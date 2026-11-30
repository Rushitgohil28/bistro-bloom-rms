import React, { useEffect, useMemo, useState } from 'react';
import { io } from 'socket.io-client';
import {
  BellRing,
  ChefHat,
  Lock,
  LogOut,
  QrCode,
  UtensilsCrossed
} from 'lucide-react';
import CustomerView from './components/CustomerView';
import ReceptionView from './components/ReceptionView';
import KitchenView from './components/KitchenView';
import TableQRManager from './components/TableQRManager';
import StaffLoginModal from './components/StaffLoginModal';
import { playKitchenBell, playReceptionAlarm } from './utils/sound';

function getInitialRoute() {
  const path = window.location.pathname.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const tableParam = Number(params.get('table')) || 1;

  if (path.startsWith('/reception')) return { tab: 'reception', table: tableParam };
  if (path.startsWith('/kitchen')) return { tab: 'kitchen', table: tableParam };
  if (path.startsWith('/tables') || path.startsWith('/qr')) return { tab: 'tables', table: tableParam };
  return { tab: 'customer', table: tableParam };
}

export default function App() {
  const initial = useMemo(() => getInitialRoute(), []);
  const [activeTab, setActiveTab] = useState(initial.tab);
  const [tableNumber, setTableNumber] = useState(initial.table);

  // Staff Authentication state
  const [staffToken, setStaffToken] = useState(() => localStorage.getItem('bb_staff_token') || '');
  const [staffRole, setStaffRole] = useState(() => localStorage.getItem('bb_staff_role') || '');
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const [restaurantName, setRestaurantName] = useState('Bistro Bloom');
  const [tagline, setTagline] = useState('Wood-Fired Kitchen & Artisan Bar');
  const [menu, setMenu] = useState([]);
  const [toppings, setToppings] = useState([]);
  const [tables, setTables] = useState([]);
  const [orders, setOrders] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [networkIp, setNetworkIp] = useState('localhost');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [loading, setLoading] = useState(true);

  const navigateTab = (tab) => {
    setActiveTab(tab);
    const nextUrl =
      tab === 'customer'
        ? `/?table=${tableNumber}`
        : tab === 'reception'
          ? '/reception'
          : tab === 'kitchen'
            ? '/kitchen'
            : '/tables';
    window.history.pushState({}, '', nextUrl);
  };

  // Verify existing staff token on startup
  useEffect(() => {
    if (!staffToken) return;
    fetch('/api/auth/me', {
      headers: { Authorization: `Bearer ${staffToken}` }
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.authenticated) {
          localStorage.removeItem('bb_staff_token');
          localStorage.removeItem('bb_staff_role');
          setStaffToken('');
          setStaffRole('');
        } else {
          setStaffRole(data.role);
        }
      })
      .catch(() => {});
  }, [staffToken]);

  // Initial data fetch
  useEffect(() => {
    async function loadAll() {
      try {
        const [menuRes, tablesRes, ordersRes, reviewsRes] = await Promise.all([
          fetch('/api/menu').then((r) => r.json()),
          fetch('/api/tables').then((r) => r.json()),
          fetch('/api/orders').then((r) => r.json()),
          fetch('/api/reviews').then((r) => r.json())
        ]);
        setRestaurantName(menuRes.restaurantName || 'Bistro Bloom');
        setTagline(menuRes.tagline || '');
        setMenu(menuRes.menu || []);
        setToppings(menuRes.toppings || []);
        setNetworkIp(menuRes.networkIp || 'localhost');
        setTables(tablesRes.tables || []);
        setOrders(ordersRes || []);
        setReviews(reviewsRes || []);
      } catch (err) {
        console.error('Failed to load initial data', err);
      } finally {
        setLoading(false);
      }
    }
    loadAll();
  }, []);

  // Real-time Socket.IO
  useEffect(() => {
    const socket = io();
    if (staffRole === 'reception') socket.emit('join:role', 'reception');
    if (staffRole === 'kitchen' || staffRole === 'reception') socket.emit('join:role', 'kitchen');
    socket.emit('join:table', tableNumber);

    socket.on('order:new', (order) => {
      setOrders((prev) => {
        if (prev.some((o) => o.id === order.id)) return prev;
        return [order, ...prev];
      });
      if (staffRole === 'reception' && soundEnabled) {
        playReceptionAlarm();
      }
    });

    socket.on('order:updated', (updated) => {
      setOrders((prev) => {
        const exists = prev.some((o) => o.id === updated.id);
        if (!exists) return [updated, ...prev];
        return prev.map((o) => (o.id === updated.id ? updated : o));
      });
      if (updated.status === 'approved' && staffRole && soundEnabled) {
        playKitchenBell();
      }
    });

    socket.on('order:paid', (updated) => {
      setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
    });

    socket.on('review:new', (review) => {
      setReviews((prev) => {
        if (prev.some((r) => r.id === review.id)) return prev;
        return [review, ...prev];
      });
    });

    socket.on('tables:updated', (nextTables) => {
      setTables(nextTables);
    });

    return () => {
      socket.disconnect();
    };
  }, [tableNumber, soundEnabled, staffRole]);

  const handleAuthSuccess = (token, role) => {
    localStorage.setItem('bb_staff_token', token);
    localStorage.setItem('bb_staff_role', role);
    setStaffToken(token);
    setStaffRole(role);
    setLoginModalOpen(false);
    if (activeTab === 'customer') {
      navigateTab(role === 'kitchen' ? 'kitchen' : 'reception');
    } else if (role === 'kitchen' && activeTab !== 'kitchen') {
      navigateTab('kitchen');
    }
  };

  const handleLogout = async () => {
    if (staffToken) {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${staffToken}` }
      }).catch(() => {});
    }
    localStorage.removeItem('bb_staff_token');
    localStorage.removeItem('bb_staff_role');
    setStaffToken('');
    setStaffRole('');
    navigateTab('customer');
  };

  const handleUnauthorized = () => {
    localStorage.removeItem('bb_staff_token');
    localStorage.removeItem('bb_staff_role');
    setStaffToken('');
    setStaffRole('');
    setLoginModalOpen(true);
  };

  const handlePlaceOrder = async (payload) => {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Order failed');
    const created = await res.json();
    setOrders((prev) => (prev.some((o) => o.id === created.id) ? prev : [created, ...prev]));
    return created;
  };

  const handleUpdateStatus = async (orderId, status) => {
    const res = await fetch(`/api/orders/${orderId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${staffToken}`
      },
      body: JSON.stringify({ status })
    });
    if (res.status === 401) {
      handleUnauthorized();
      return;
    }
    if (res.ok) {
      const updated = await res.json();
      setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
    }
  };

  const handlePayBill = async (payload) => {
    const res = await fetch('/api/orders/pay', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return res.json();
  };

  const handleSubmitReview = async (payload) => {
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return res.json();
  };

  const handleAddTable = async (payload) => {
    const res = await fetch('/api/tables', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${staffToken}`
      },
      body: JSON.stringify(payload)
    });
    if (res.status === 401) {
      handleUnauthorized();
      return;
    }
    if (res.ok) {
      const created = await res.json();
      setTables((prev) => [...prev, created].sort((a, b) => a.number - b.number));
    }
  };

  const handleDeleteTable = async (num) => {
    const res = await fetch(`/api/tables/${num}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${staffToken}` }
    });
    if (res.status === 401) {
      handleUnauthorized();
      return;
    }
    if (res.ok) {
      setTables((prev) => prev.filter((t) => t.number !== num));
    }
  };

  const pendingCount = orders.filter((o) => o.status === 'pending').length;
  const kitchenCount = orders.filter((o) => ['approved', 'baking'].includes(o.status)).length;
  const tableOrders = orders.filter((o) => o.tableNumber === tableNumber);

  const isStaff = Boolean(staffToken && staffRole);
  const canAccessTab =
    activeTab === 'customer' ||
    (isStaff &&
      (staffRole === 'reception' || (staffRole === 'kitchen' && activeTab === 'kitchen')));

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7FBF8]">
        <div className="text-center">
          <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-emerald-200 border-t-[#059669]" />
          <p className="text-sm font-bold text-[#4B6356]">Loading {restaurantName}...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7FBF8] text-[#14221B]">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-emerald-100 bg-white/95 backdrop-blur-md print:hidden">
        <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-3 py-2.5 sm:px-6 md:flex-row md:items-center md:justify-between md:py-3">
          <div className="flex items-center justify-between gap-3">
            <div
              onClick={() => navigateTab('customer')}
              className="flex cursor-pointer items-center gap-2.5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#059669] text-white shadow-sm">
                <UtensilsCrossed className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-lg font-bold leading-none text-[#14221B]">
                  {restaurantName}
                </div>
                <div className="text-[11px] font-semibold text-[#647D6F]">
                  {isStaff ? `${staffRole.toUpperCase()} PORTAL` : 'Smart Table Menu'}
                </div>
              </div>
            </div>

            {!isStaff && (
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-[#065F46]">
                  Table #{tableNumber}
                </span>
                <button
                  onClick={() => setLoginModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-[#F7FBF8] px-3 py-1.5 text-xs font-bold text-[#4B6356] transition hover:border-emerald-300 hover:text-[#14221B]"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>Staff Login</span>
                </button>
              </div>
            )}
          </div>

          {/* Staff-Only Navigation Tabs */}
          {isStaff && (
            <nav className="no-scrollbar flex w-full items-center gap-1.5 overflow-x-auto rounded-2xl bg-[#EFF7F1] p-1 md:w-auto">
              <button
                onClick={() => navigateTab('customer')}
                className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition sm:px-3.5 ${
                  activeTab === 'customer'
                    ? 'bg-white text-[#059669] shadow-sm'
                    : 'text-[#4B6356] hover:text-[#14221B]'
                }`}
              >
                <UtensilsCrossed className="h-3.5 w-3.5" />
                Table {tableNumber} Menu
              </button>

              {staffRole === 'reception' && (
                <button
                  onClick={() => navigateTab('reception')}
                  className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition sm:px-3.5 ${
                    activeTab === 'reception'
                      ? 'bg-white text-[#059669] shadow-sm'
                      : 'text-[#4B6356] hover:text-[#14221B]'
                  }`}
                >
                  <BellRing
                    className={`h-3.5 w-3.5 ${pendingCount > 0 ? 'animate-bounce text-[#059669]' : ''}`}
                  />
                  Reception
                  {pendingCount > 0 && (
                    <span className="rounded-full bg-[#059669] px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                      {pendingCount}
                    </span>
                  )}
                </button>
              )}

              <button
                onClick={() => navigateTab('kitchen')}
                className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition sm:px-3.5 ${
                  activeTab === 'kitchen'
                    ? 'bg-white text-[#059669] shadow-sm'
                    : 'text-[#4B6356] hover:text-[#14221B]'
                }`}
              >
                <ChefHat className="h-3.5 w-3.5" />
                Kitchen
                {kitchenCount > 0 && (
                  <span className="rounded-full bg-amber-500 px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                    {kitchenCount}
                  </span>
                )}
              </button>

              {staffRole === 'reception' && (
                <button
                  onClick={() => navigateTab('tables')}
                  className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition sm:px-3.5 ${
                    activeTab === 'tables'
                      ? 'bg-white text-[#059669] shadow-sm'
                      : 'text-[#4B6356] hover:text-[#14221B]'
                  }`}
                >
                  <QrCode className="h-3.5 w-3.5" />
                  QR & NFC
                </button>
              )}

              <button
                onClick={handleLogout}
                title="Logout Staff"
                className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Protected Staff Route Gate */}
      {!canAccessTab ? (
        <StaffLoginModal
          isFullPage
          defaultRole={activeTab === 'kitchen' ? 'kitchen' : 'reception'}
          onSuccess={handleAuthSuccess}
        />
      ) : (
        <>
          {activeTab === 'customer' && (
            <CustomerView
              restaurantName={restaurantName}
              tagline={tagline}
              menu={menu}
              toppings={toppings}
              tables={tables}
              tableNumber={tableNumber}
              onSelectTable={setTableNumber}
              tableOrders={tableOrders}
              onPlaceOrder={handlePlaceOrder}
              onPayBill={handlePayBill}
              onSubmitReview={handleSubmitReview}
            />
          )}

          {activeTab === 'reception' && staffRole === 'reception' && (
            <ReceptionView
              orders={orders}
              reviews={reviews}
              soundEnabled={soundEnabled}
              onToggleSound={() => setSoundEnabled((s) => !s)}
              onUpdateStatus={handleUpdateStatus}
            />
          )}

          {activeTab === 'kitchen' && (
            <KitchenView orders={orders} onUpdateStatus={handleUpdateStatus} />
          )}

          {activeTab === 'tables' && staffRole === 'reception' && (
            <TableQRManager
              tables={tables}
              networkIp={networkIp}
              onAddTable={handleAddTable}
              onDeleteTable={handleDeleteTable}
              onPreviewTable={(num) => {
                setTableNumber(num);
                navigateTab('customer');
              }}
            />
          )}
        </>
      )}

      {/* Modal Staff Login (triggered from Customer View header button) */}
      {loginModalOpen && (
        <StaffLoginModal
          onSuccess={handleAuthSuccess}
          onClose={() => setLoginModalOpen(false)}
        />
      )}
    </div>
  );
}
