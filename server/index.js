const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const os = require('os');
const crypto = require('crypto');
const { TOPPINGS, MENU_ITEMS, loadStore, saveStore } = require('./data');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PATCH', 'DELETE']
  }
});

app.use(cors());
app.use(express.json());

let store = loadStore();

// Staff Authentication (PINs configurable via env vars)
const STAFF_PINS = {
  reception: process.env.RECEPTION_PIN || '1111',
  kitchen: process.env.KITCHEN_PIN || '2222'
};
const activeSessions = new Map(); // token -> { role, createdAt }

function requireStaff(allowedRoles) {
  return (req, res, next) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
    const session = activeSessions.get(token);
    if (!session || !allowedRoles.includes(session.role)) {
      return res.status(401).json({ error: 'Staff authentication required' });
    }
    req.staffRole = session.role;
    next();
  };
}

function getLocalNetworkIp() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

// Socket.IO rooms for real-time updates
io.on('connection', (socket) => {
  socket.on('join:role', (role) => {
    if (role === 'reception' || role === 'kitchen') {
      socket.join(role);
    }
  });

  socket.on('join:table', (tableNumber) => {
    if (tableNumber) {
      socket.join(`table:${tableNumber}`);
    }
  });
});

// API Routes
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// Staff Auth Routes
app.post('/api/auth/login', (req, res) => {
  const { role, pin } = req.body;
  const normalizedRole = role === 'kitchen' ? 'kitchen' : 'reception';
  const expectedPin = STAFF_PINS[normalizedRole];

  if (!pin || String(pin).trim() !== expectedPin) {
    return res.status(401).json({ error: 'Invalid Staff PIN' });
  }

  const token = crypto.randomBytes(24).toString('hex');
  activeSessions.set(token, { role: normalizedRole, createdAt: Date.now() });
  res.json({ token, role: normalizedRole });
});

app.get('/api/auth/me', (req, res) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
  const session = activeSessions.get(token);
  if (!session) {
    return res.status(401).json({ authenticated: false });
  }
  res.json({ authenticated: true, role: session.role });
});

app.post('/api/auth/logout', (req, res) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
  if (token) activeSessions.delete(token);
  res.json({ ok: true });
});

app.get('/api/menu', (_req, res) => {
  res.json({
    restaurantName: store.restaurantName,
    tagline: store.tagline,
    menu: MENU_ITEMS,
    toppings: TOPPINGS,
    networkIp: getLocalNetworkIp()
  });
});

app.get('/api/tables', (_req, res) => {
  res.json({
    tables: store.tables,
    networkIp: getLocalNetworkIp()
  });
});

app.post('/api/tables', requireStaff(['reception']), (req, res) => {
  const { number, label, seats } = req.body;
  const tableNum = Number(number);
  if (!tableNum || tableNum < 1) {
    return res.status(400).json({ error: 'Valid table number is required' });
  }
  if (store.tables.some((t) => t.number === tableNum)) {
    return res.status(409).json({ error: `Table ${tableNum} already exists` });
  }
  const newTable = {
    id: `table-${tableNum}`,
    number: tableNum,
    label: label?.trim() || `Table ${tableNum}`,
    seats: Number(seats) || 4,
    nfcTagId: `NFC-TBL-${String(tableNum).padStart(2, '0')}`
  };
  store.tables.push(newTable);
  store.tables.sort((a, b) => a.number - b.number);
  saveStore(store);
  io.emit('tables:updated', store.tables);
  res.status(201).json(newTable);
});

app.delete('/api/tables/:number', requireStaff(['reception']), (req, res) => {
  const tableNum = Number(req.params.number);
  store.tables = store.tables.filter((t) => t.number !== tableNum);
  saveStore(store);
  io.emit('tables:updated', store.tables);
  res.json({ ok: true });
});

app.get('/api/orders', (req, res) => {
  const tableFilter = req.query.table ? Number(req.query.table) : null;
  const orders = tableFilter
    ? store.orders.filter((o) => o.tableNumber === tableFilter)
    : store.orders;
  res.json(orders);
});

app.post('/api/orders', (req, res) => {
  const { tableNumber, customerName, items } = req.body;
  const tableNum = Number(tableNumber);

  if (!tableNum || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Table number and at least one item are required' });
  }

  let subtotal = 0;
  const normalizedItems = items.map((entry) => {
    const menuItem = MENU_ITEMS.find((m) => m.id === entry.itemId);
    if (!menuItem) {
      throw new Error(`Unknown menu item: ${entry.itemId}`);
    }
    const sizeObj = menuItem.sizes.find((s) => s.name === entry.size) || menuItem.sizes[0];
    const selectedToppings = (entry.toppingIds || [])
      .map((tid) => TOPPINGS.find((t) => t.id === tid))
      .filter(Boolean);
    const toppingsSum = selectedToppings.reduce((acc, t) => acc + t.price, 0);
    const unitPrice = menuItem.price + (sizeObj ? sizeObj.priceDelta : 0) + toppingsSum;
    const quantity = Math.max(1, Number(entry.quantity) || 1);
    const totalPrice = unitPrice * quantity;
    subtotal += totalPrice;

    return {
      itemId: menuItem.id,
      name: menuItem.name,
      isVeg: menuItem.isVeg,
      size: sizeObj ? sizeObj.name : 'Regular',
      quantity,
      toppings: selectedToppings.map((t) => ({ id: t.id, name: t.name, price: t.price })),
      notes: entry.notes || '',
      unitPrice,
      totalPrice
    };
  });

  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;
  const now = new Date().toISOString();

  const order = {
    id: `ORD-${store.nextOrderNum++}`,
    tableNumber: tableNum,
    customerName: customerName?.trim() || `Table ${tableNum} Guest`,
    items: normalizedItems,
    subtotal,
    tax,
    total,
    status: 'pending', // pending -> approved -> baking -> delivered (or rejected)
    paymentStatus: 'unpaid',
    paymentMethod: null,
    tip: 0,
    paidAt: null,
    rating: null,
    createdAt: now,
    updatedAt: now
  };

  store.orders.unshift(order);
  saveStore(store);

  // Notify Reception (triggers alarm!), Kitchen, and the Customer's Table
  io.emit('order:new', order);
  io.to(`table:${tableNum}`).emit('order:updated', order);

  res.status(201).json(order);
});

app.patch('/api/orders/:id/status', requireStaff(['reception', 'kitchen']), (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const allowed = ['pending', 'approved', 'baking', 'delivered', 'rejected'];
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  const order = store.orders.find((o) => o.id === id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  order.status = status;
  order.updatedAt = new Date().toISOString();
  saveStore(store);

  io.emit('order:updated', order);
  io.to(`table:${order.tableNumber}`).emit('order:updated', order);

  res.json(order);
});

app.post('/api/orders/pay', (req, res) => {
  const { tableNumber, paymentMethod, tip } = req.body;
  const tableNum = Number(tableNumber);
  if (!tableNum) {
    return res.status(400).json({ error: 'Table number is required' });
  }

  const unpaidOrders = store.orders.filter(
    (o) => o.tableNumber === tableNum && o.paymentStatus === 'unpaid' && o.status !== 'rejected'
  );

  if (unpaidOrders.length === 0) {
    return res.status(400).json({ error: 'No unpaid orders found for this table' });
  }

  const now = new Date().toISOString();
  const tipAmount = Math.max(0, Number(tip) || 0);

  unpaidOrders.forEach((order, index) => {
    order.paymentStatus = 'paid';
    order.paymentMethod = paymentMethod || 'upi';
    order.tip = index === 0 ? tipAmount : 0;
    order.paidAt = now;
    order.updatedAt = now;
  });

  saveStore(store);

  unpaidOrders.forEach((order) => {
    io.emit('order:paid', order);
    io.to(`table:${tableNum}`).emit('order:updated', order);
  });

  res.json({
    ok: true,
    paidCount: unpaidOrders.length,
    orders: unpaidOrders
  });
});

app.get('/api/reviews', (_req, res) => {
  res.json(store.reviews);
});

app.post('/api/reviews', (req, res) => {
  const { tableNumber, orderId, stars, foodStars, serviceStars, tags, comment, customerName } = req.body;
  const review = {
    id: `REV-${Date.now()}`,
    tableNumber: Number(tableNumber) || null,
    orderId: orderId || null,
    customerName: customerName?.trim() || `Table ${tableNumber || '?'} Guest`,
    stars: Math.min(5, Math.max(1, Number(stars) || 5)),
    foodStars: Math.min(5, Math.max(1, Number(foodStars) || Number(stars) || 5)),
    serviceStars: Math.min(5, Math.max(1, Number(serviceStars) || Number(stars) || 5)),
    tags: Array.isArray(tags) ? tags : [],
    comment: comment?.trim() || '',
    createdAt: new Date().toISOString()
  };

  store.reviews.unshift(review);

  if (orderId) {
    const order = store.orders.find((o) => o.id === orderId);
    if (order) {
      order.rating = review;
    }
  } else if (tableNumber) {
    const latestPaid = store.orders.find(
      (o) => o.tableNumber === Number(tableNumber) && o.paymentStatus === 'paid' && !o.rating
    );
    if (latestPaid) {
      latestPaid.rating = review;
    }
  }

  saveStore(store);
  io.emit('review:new', review);

  res.status(201).json(review);
});

// Serve built frontend if available
const clientDist = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/socket.io')) {
      return res.status(404).json({ error: 'Not found' });
    }
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Bistro Bloom RMS running on http://localhost:${PORT}`);
  console.log(`Network QR URL: http://${getLocalNetworkIp()}:${PORT}`);
});
