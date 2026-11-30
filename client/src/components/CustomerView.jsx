import React, { useMemo, useState } from 'react';
import {
  Box,
  CheckCircle2,
  ChefHat,
  Clock,
  CreditCard,
  Flame,
  Heart,
  Minus,
  Plus,
  QrCode,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  Utensils,
  Wallet,
  X
} from 'lucide-react';
import Dish3DViewer from './Dish3DViewer';
import DishArt from './DishArt';

const CATEGORY_META = [
  { name: 'All', emoji: '🍽️' },
  { name: 'Wood-Fired Pizza', emoji: '🍕' },
  { name: 'Gourmet Burgers', emoji: '🍔' },
  { name: 'Artisanal Pasta', emoji: '🍝' },
  { name: 'Fresh Bowls', emoji: '🥗' },
  { name: 'Sides & Starters', emoji: '🍟' },
  { name: 'Craft Drinks & Desserts', emoji: '🍹' }
];

const STATUS_STEPS = [
  { key: 'pending', label: 'Order Sent', desc: 'Waiting for reception approval' },
  { key: 'approved', label: 'Approved', desc: 'Sent to cooking department' },
  { key: 'baking', label: 'Baking Food', desc: 'Chef is preparing your dish' },
  { key: 'delivered', label: 'Delivered', desc: 'Served fresh at your table' }
];

const REVIEW_TAGS = [
  'Delicious Food!',
  'Loved 3D Menu',
  'Fast Service',
  'Great Toppings',
  'Warm Ambience',
  'Worth Every Rupee'
];

export default function CustomerView({
  restaurantName,
  tagline,
  menu,
  toppings,
  tables,
  tableNumber,
  onSelectTable,
  tableOrders,
  onPlaceOrder,
  onPayBill,
  onSubmitReview
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Customization + 3D modal state
  const [activeItem, setActiveItem] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedToppingIds, setSelectedToppingIds] = useState([]);
  const [itemNotes, setItemNotes] = useState('');
  const [itemQty, setItemQty] = useState(1);

  // Cart & modals
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [isPlacing, setIsPlacing] = useState(false);

  // Payment & Rating modals
  const [payModalOpen, setPayModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [tipAmount, setTipAmount] = useState(30);
  const [isPaying, setIsPaying] = useState(false);

  const [ratingModalOpen, setRatingModalOpen] = useState(false);
  const [lastPaidOrderId, setLastPaidOrderId] = useState(null);
  const [stars, setStars] = useState(5);
  const [foodStars, setFoodStars] = useState(5);
  const [serviceStars, setServiceStars] = useState(5);
  const [selectedTags, setSelectedTags] = useState(['Delicious Food!', 'Loved 3D Menu']);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const filteredMenu = useMemo(() => {
    return menu.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (vegOnly && !item.isVeg) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
      }
      return true;
    });
  }, [menu, selectedCategory, vegOnly, searchQuery]);

  const openCustomizeModal = (item) => {
    setActiveItem(item);
    setSelectedSize(item.sizes?.[0]?.name || 'Regular');
    setSelectedToppingIds(item.defaultToppings || []);
    setItemNotes('');
    setItemQty(1);
  };

  const toggleTopping = (tid) => {
    setSelectedToppingIds((prev) =>
      prev.includes(tid) ? prev.filter((id) => id !== tid) : [...prev, tid]
    );
  };

  const activeToppings = useMemo(() => {
    return toppings.filter((t) => selectedToppingIds.includes(t.id));
  }, [toppings, selectedToppingIds]);

  const activeItemUnitPrice = useMemo(() => {
    if (!activeItem) return 0;
    const sizeObj = activeItem.sizes?.find((s) => s.name === selectedSize) || activeItem.sizes?.[0];
    const toppingsSum = activeToppings.reduce((sum, t) => sum + t.price, 0);
    return activeItem.price + (sizeObj?.priceDelta || 0) + toppingsSum;
  }, [activeItem, selectedSize, activeToppings]);

  const handleAddToCart = () => {
    if (!activeItem) return;
    setCart((prev) => [
      ...prev,
      {
        cartId: `${activeItem.id}-${Date.now()}`,
        itemId: activeItem.id,
        name: activeItem.name,
        isVeg: activeItem.isVeg,
        size: selectedSize,
        toppingIds: selectedToppingIds,
        toppings: activeToppings,
        notes: itemNotes,
        quantity: itemQty,
        unitPrice: activeItemUnitPrice,
        totalPrice: activeItemUnitPrice * itemQty
      }
    ]);
    setActiveItem(null);
    setCartOpen(true);
  };

  const updateCartQty = (cartId, delta) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.cartId === cartId
            ? { ...c, quantity: c.quantity + delta, totalPrice: (c.quantity + delta) * c.unitPrice }
            : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const cartSubtotal = cart.reduce((sum, c) => sum + c.totalPrice, 0);
  const cartTax = Math.round(cartSubtotal * 0.05);
  const cartTotal = cartSubtotal + cartTax;
  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);

  const handleCheckoutOrder = async () => {
    if (!tableNumber || cart.length === 0) return;
    setIsPlacing(true);
    try {
      await onPlaceOrder({
        tableNumber,
        customerName,
        items: cart.map((c) => ({
          itemId: c.itemId,
          size: c.size,
          toppingIds: c.toppingIds,
          notes: c.notes,
          quantity: c.quantity
        }))
      });
      setCart([]);
      setCartOpen(false);
    } finally {
      setIsPlacing(false);
    }
  };

  const activeOrders = tableOrders.filter((o) => o.status !== 'rejected');
  const unpaidOrders = activeOrders.filter((o) => o.paymentStatus === 'unpaid');
  const unpaidTotal = unpaidOrders.reduce((sum, o) => sum + o.total, 0);
  const hasDeliveredUnpaid = unpaidOrders.some((o) => o.status === 'delivered');

  const handleCompletePayment = async () => {
    setIsPaying(true);
    try {
      const res = await onPayBill({
        tableNumber,
        paymentMethod,
        tip: tipAmount
      });
      setPayModalOpen(false);
      setLastPaidOrderId(res?.orders?.[0]?.id || null);
      setReviewSubmitted(false);
      setRatingModalOpen(true);
    } finally {
      setIsPaying(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    await onSubmitReview({
      tableNumber,
      orderId: lastPaidOrderId,
      customerName,
      stars,
      foodStars,
      serviceStars,
      tags: selectedTags,
      comment: reviewComment
    });
    setReviewSubmitted(true);
    setTimeout(() => {
      setRatingModalOpen(false);
      setReviewComment('');
    }, 1600);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-28 pt-5 sm:px-6">
      {/* Hero / Table Detection Banner */}
      <div className="relative mb-7 overflow-hidden rounded-[2rem] border border-emerald-200/70 bg-gradient-to-br from-white via-[#ECFDF5] to-[#FEF3C7]/80 p-5 shadow-md shadow-emerald-950/5 sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-emerald-200/35 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 left-1/3 h-40 w-40 rounded-full bg-amber-200/35 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/90 px-3.5 py-1 text-xs font-bold text-[#065F46] shadow-sm">
              <QrCode className="h-3.5 w-3.5" />
              <span>QR & NFC Smart Table Ordering</span>
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              <span className="text-emerald-700">Live Kitchen</span>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-[#14221B] sm:text-5xl">
              {restaurantName}
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#4B6356] sm:text-base">
              {tagline} — Customize toppings & inspect every dish in interactive 360° 3D before ordering.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-bold text-[#065F46]">
              <span className="rounded-full bg-white/80 px-3 py-1 shadow-sm">✨ Live 3D Toppings</span>
              <span className="rounded-full bg-white/80 px-3 py-1 shadow-sm">🔥 Real-time Baking Status</span>
              <span className="rounded-full bg-white/80 px-3 py-1 shadow-sm">💳 Pay After Meal</span>
            </div>
          </div>

          {/* Table Selector / Auto-detected Badge */}
          <div className="flex w-full items-center gap-3.5 rounded-2xl border border-emerald-200 bg-white/95 p-4 shadow-md shadow-emerald-950/5 backdrop-blur lg:w-auto lg:min-w-[240px]">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#059669] to-[#065F46] text-white shadow-sm">
              <Utensils className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#647D6F]">
                Your Table
              </div>
              <select
                value={tableNumber}
                onChange={(e) => onSelectTable(Number(e.target.value))}
                className="mt-0.5 w-full cursor-pointer bg-transparent text-base font-extrabold text-[#14221B] focus:outline-none"
              >
                {tables.map((t) => (
                  <option key={t.id} value={t.number}>
                    {t.label} (Table #{t.number})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Live Table Order Tracker (shows whenever table has active orders) */}
      {activeOrders.length > 0 && (
        <div className="mb-7 rounded-3xl border border-emerald-200/80 bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />
                <h2 className="text-lg font-extrabold text-[#14221B]">
                  Table {tableNumber} — Live Order Tracker
                </h2>
              </div>
              <p className="text-xs text-[#4B6356]">
                Updates automatically in real-time from Reception & Kitchen
              </p>
            </div>

            {unpaidTotal > 0 ? (
              <button
                onClick={() => setPayModalOpen(true)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white shadow-sm transition ${hasDeliveredUnpaid
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-[#059669] hover:bg-[#047857]'
                  }`}
              >
                <CreditCard className="h-4 w-4" />
                Pay Bill Online (₹{unpaidTotal})
              </button>
            ) : (
              <button
                onClick={() => {
                  setReviewSubmitted(false);
                  setRatingModalOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-amber-600"
              >
                <Star className="h-4 w-4 fill-white" />
                Rate Your Meal
              </button>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {activeOrders.slice(0, 4).map((order) => {
              const currentIdx = STATUS_STEPS.findIndex((s) => s.key === order.status);
              return (
                <div
                  key={order.id}
                  className="rounded-2xl border border-emerald-100 bg-[#F7FBF8] p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-[#065F46]">
                        {order.id}
                      </span>
                      <span className="text-xs font-medium text-[#4B6356]">
                        {order.items.reduce((s, i) => s + i.quantity, 0)} items • ₹{order.total}
                      </span>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${order.paymentStatus === 'paid'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-amber-100 text-amber-800'
                        }`}
                    >
                      {order.paymentStatus === 'paid' ? 'Paid ✓' : 'Unpaid'}
                    </span>
                  </div>

                  {/* 4-Step Progress Bar */}
                  <div className="grid grid-cols-4 gap-1.5">
                    {STATUS_STEPS.map((step, idx) => {
                      const done = idx <= currentIdx;
                      const isCurrent = idx === currentIdx;
                      return (
                        <div key={step.key} className="flex flex-col">
                          <div
                            className={`h-2 w-full rounded-full transition-all ${done
                              ? order.status === 'delivered'
                                ? 'bg-emerald-500'
                                : 'bg-[#059669]'
                              : 'bg-emerald-100'
                              }`}
                          />
                          <span
                            className={`mt-1.5 text-[11px] font-bold leading-tight ${isCurrent
                              ? order.status === 'delivered'
                                ? 'text-emerald-700'
                                : 'text-[#059669]'
                              : done
                                ? 'text-[#14221B]'
                                : 'text-[#849C8E]'
                              }`}
                          >
                            {step.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Highlighted Live Status Pill */}
                  <div className="mt-3 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold shadow-sm">
                    {order.status === 'baking' && (
                      <>
                        <Flame className="h-4 w-4 animate-bounce text-emerald-600" />
                        <span className="text-emerald-700">
                          Baking Food — Our chef is freshly preparing your order!
                        </span>
                      </>
                    )}
                    {order.status === 'delivered' && (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        <span className="text-emerald-700">
                          Delivered — Enjoy your meal! Pay online whenever you’re ready.
                        </span>
                      </>
                    )}
                    {order.status === 'approved' && (
                      <>
                        <ChefHat className="h-4 w-4 text-amber-600" />
                        <span className="text-amber-800">
                          Approved by Reception — Queued in the kitchen.
                        </span>
                      </>
                    )}
                    {order.status === 'pending' && (
                      <>
                        <Clock className="h-4 w-4 text-emerald-600" />
                        <span className="text-[#4B6356]">
                          Order received — Reception bell is ringing for approval.
                        </span>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Search, Veg Filter & Category Pills */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#758E80]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search wood-fired pizza, truffle pasta, burgers..."
              className="w-full rounded-2xl border border-emerald-200/80 bg-white py-2.5 pl-10 pr-4 text-sm text-[#14221B] placeholder-[#758E80] shadow-sm focus:border-[#059669] focus:outline-none"
            />
          </div>

          <button
            onClick={() => setVegOnly((v) => !v)}
            className={`inline-flex items-center gap-2 self-start rounded-2xl border px-4 py-2.5 text-xs font-bold transition ${vegOnly
              ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
              : 'border-emerald-200/80 bg-white text-[#4B6356] hover:border-emerald-300'
              }`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${vegOnly ? 'bg-emerald-500' : 'bg-emerald-400/60'}`}
            />
            Pure Veg Only
          </button>
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {CATEGORY_META.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition ${
                selectedCategory === cat.name
                  ? 'bg-[#059669] text-white shadow-md shadow-emerald-600/20'
                  : 'border border-emerald-100 bg-white text-[#4B6356] hover:border-emerald-200 hover:bg-emerald-50/70'
              }`}
            >
              <span>{cat.emoji}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredMenu.map((item) => (
          <div
            key={item.id}
            onClick={() => openCustomizeModal(item)}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-emerald-100/90 bg-white p-3.5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-950/5 active:scale-[0.99]"
          >
            {/* Illustrated Dish Header */}
            <div className="relative">
              <DishArt modelType={item.modelType} modelColor={item.modelColor} />
              <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-white/95 shadow-sm backdrop-blur">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      item.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                    }`}
                  />
                </span>
                {item.popular && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-700 shadow-sm backdrop-blur">
                    <Sparkles className="h-3 w-3 text-amber-500" /> Bestseller
                  </span>
                )}
              </div>

              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#14221B]/85 px-2.5 py-1 text-[10px] font-bold text-white shadow-sm backdrop-blur">
                <Box className="h-3 w-3 text-[#FCD34D]" />
                3D View
              </span>
            </div>

            <div className="flex flex-1 flex-col px-1.5 pb-1 pt-3.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#647D6F]">
                {item.category}
              </div>
              <h3 className="mt-0.5 text-lg font-extrabold text-[#14221B] transition group-hover:text-[#059669]">
                {item.name}
              </h3>
              <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-[#4B6356]">
                {item.description}
              </p>

              <div className="mt-3.5 flex items-center gap-2.5 text-xs font-medium text-[#647D6F]">
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-amber-800">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  <strong>{item.rating}</strong>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {item.prepTime}
                </span>
                <span>•</span>
                <span>{item.calories}</span>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-emerald-50 pt-3.5">
                <div>
                  <span className="text-[11px] font-medium text-[#647D6F]">Starts at</span>
                  <div className="text-xl font-extrabold text-[#14221B]">₹{item.price}</div>
                </div>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-emerald-50 px-4 py-2.5 text-xs font-extrabold text-[#059669] transition group-hover:bg-[#059669] group-hover:text-white group-hover:shadow-md group-hover:shadow-emerald-600/20"
                >
                  <Plus className="h-4 w-4" />
                  Customize
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Cart Bar */}
      {cartCount > 0 && (
        <div className="fixed bottom-5 left-1/2 z-30 w-[92%] max-w-xl -translate-x-1/2">
          <button
            onClick={() => setCartOpen(true)}
            className="flex w-full items-center justify-between rounded-2xl bg-[#14221B] px-5 py-3.5 text-white shadow-xl transition hover:bg-[#332B26]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#059669] font-extrabold">
                {cartCount}
              </div>
              <div className="text-left">
                <div className="text-sm font-bold">Table {tableNumber} Order</div>
                <div className="text-xs text-emerald-200">Tap to review & send to kitchen</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-base font-extrabold">
              <span>₹{cartTotal}</span>
              <ShoppingBag className="h-5 w-5 text-[#FCD34D]" />
            </div>
          </button>
        </div>
      )}

      {/* 3D Dish Preview & Toppings Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 backdrop-blur-sm sm:items-center sm:p-5">
          <div className="flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-[#F7FBF8] shadow-2xl sm:max-h-[92vh] sm:rounded-3xl">
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="mb-3 flex items-start justify-between gap-3 sm:mb-4">
                <div className="min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#059669] sm:text-xs">
                    {activeItem.category} • Interactive 3D
                  </span>
                  <h2 className="font-display text-xl font-bold text-[#14221B] sm:text-2xl">
                    {activeItem.name}
                  </h2>
                </div>
                <button
                  onClick={() => setActiveItem(null)}
                  className="shrink-0 rounded-full bg-emerald-100 p-2 text-[#4B6356] hover:bg-emerald-200"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Interactive 3D Viewer */}
              <Dish3DViewer item={activeItem} selectedToppings={activeToppings} />

              <p className="mt-3 text-xs leading-relaxed text-[#4B6356] sm:mt-4 sm:text-sm">
                {activeItem.description}
              </p>

              {/* Size Selector */}
              {activeItem.sizes?.length > 0 && (
                <div className="mt-4 sm:mt-5">
                  <h4 className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#647D6F]">
                    Choose Portion Size
                  </h4>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {activeItem.sizes.map((s) => (
                      <button
                        key={s.name}
                        onClick={() => setSelectedSize(s.name)}
                        className={`rounded-2xl border p-2.5 text-left text-xs font-bold transition sm:p-3 ${selectedSize === s.name
                          ? 'border-[#059669] bg-emerald-50 text-[#065F46]'
                          : 'border-emerald-100 bg-white text-[#14221B] hover:border-emerald-200'
                          }`}
                      >
                        <div className="truncate">{s.name}</div>
                        <div className="mt-0.5 text-[11px] font-semibold text-[#647D6F]">
                          {s.priceDelta === 0 ? 'Base price' : `+₹${s.priceDelta}`}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Toppings Selector (Updates 3D live!) */}
              {activeItem.availableToppings?.length > 0 && (
                <div className="mt-4 sm:mt-5">
                  <div className="mb-2 flex items-center justify-between">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#647D6F]">
                      Toppings & Garnish (Updates 3D)
                    </h4>
                    <span className="text-xs font-semibold text-[#059669]">
                      {selectedToppingIds.length} selected
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                    {toppings
                      .filter((t) => activeItem.availableToppings.includes(t.id))
                      .map((t) => {
                        const checked = selectedToppingIds.includes(t.id);
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => toggleTopping(t.id)}
                            className={`flex min-w-0 items-center justify-between rounded-2xl border px-3 py-2.5 text-left text-xs font-bold transition ${checked
                              ? 'border-[#059669] bg-emerald-50 text-[#065F46]'
                              : 'border-emerald-100 bg-white text-[#14221B] hover:border-emerald-200'
                              }`}
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              <span
                                className="h-3 w-3 shrink-0 rounded-full border border-black/10"
                                style={{ backgroundColor: t.color }}
                              />
                              <span className="truncate">{t.name}</span>
                            </span>
                            <span className="ml-2 shrink-0 text-[11px] text-[#4B6356]">+₹{t.price}</span>
                          </button>
                        );
                      })}
                  </div>
                </div>
              )}

              {/* Chef Notes */}
              <div className="mt-4 sm:mt-5">
                <input
                  type="text"
                  value={itemNotes}
                  onChange={(e) => setItemNotes(e.target.value)}
                  placeholder="Special cooking note (e.g., extra crispy, less spicy)..."
                  className="w-full rounded-2xl border border-emerald-200 bg-white px-4 py-2.5 text-sm text-[#14221B] placeholder-[#758E80] focus:border-[#059669] focus:outline-none"
                />
              </div>
            </div>

            {/* Sticky Qty + Add to Order Footer */}
            <div className="flex items-center justify-between gap-3 border-t border-emerald-100 bg-white px-4 py-3 sm:px-6 sm:py-4">
              <div className="flex shrink-0 items-center gap-2 rounded-2xl border border-emerald-200 bg-[#F7FBF8] px-2.5 py-1.5 sm:gap-3 sm:px-3">
                <button
                  onClick={() => setItemQty((q) => Math.max(1, q - 1))}
                  className="rounded-lg p-1 text-[#4B6356] hover:bg-emerald-50"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-5 text-center text-sm font-extrabold">{itemQty}</span>
                <button
                  onClick={() => setItemQty((q) => q + 1)}
                  className="rounded-lg p-1 text-[#4B6356] hover:bg-emerald-50"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 truncate rounded-2xl bg-[#059669] px-4 py-3 text-xs font-extrabold text-white shadow-md transition hover:bg-[#047857] sm:px-6 sm:py-3.5 sm:text-sm"
              >
                Add to Order — ₹{activeItemUnitPrice * itemQty}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer Modal */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col bg-[#F7FBF8] p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-emerald-100 pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#14221B]">Table {tableNumber} Cart</h2>
                <p className="text-xs text-[#4B6356]">Review items before sending to Reception</p>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="rounded-full bg-emerald-100 p-2 text-[#4B6356]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto py-4">
              {cart.map((c) => (
                <div key={c.cartId} className="rounded-2xl border border-emerald-100 bg-white p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-extrabold text-[#14221B]">{c.name}</div>
                      <div className="text-xs text-[#647D6F]">{c.size}</div>
                      {c.toppings.length > 0 && (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {c.toppings.map((t) => (
                            <span
                              key={t.id}
                              className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-[#065F46]"
                            >
                              +{t.name}
                            </span>
                          ))}
                        </div>
                      )}
                      {c.notes && (
                        <div className="mt-1 text-[11px] italic text-[#4B6356]">“{c.notes}”</div>
                      )}
                    </div>
                    <div className="text-sm font-extrabold text-[#14221B]">₹{c.totalPrice}</div>
                  </div>
                  <div className="mt-2.5 flex items-center justify-end gap-2">
                    <button
                      onClick={() => updateCartQty(c.cartId, -1)}
                      className="rounded-lg border border-emerald-200 p-1 text-[#4B6356]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-5 text-center text-xs font-bold">{c.quantity}</span>
                    <button
                      onClick={() => updateCartQty(c.cartId, 1)}
                      className="rounded-lg border border-emerald-200 p-1 text-[#4B6356]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 border-t border-emerald-100 pt-4">
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your Name (optional)"
                className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2 text-sm focus:border-[#059669] focus:outline-none"
              />
              <div className="space-y-1 text-xs text-[#4B6356]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{cartSubtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST (5%)</span>
                  <span>₹{cartTax}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-[#14221B]">
                  <span>Total</span>
                  <span>₹{cartTotal}</span>
                </div>
              </div>
              <button
                disabled={isPlacing || cart.length === 0}
                onClick={handleCheckoutOrder}
                className="w-full rounded-2xl bg-[#059669] py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-[#047857] disabled:opacity-50"
              >
                {isPlacing ? 'Sending Order...' : `Place Order • Table ${tableNumber}`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Post-Meal Online Payment Modal */}
      {payModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-[#F7FBF8] p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-[#14221B]">
                Pay Table {tableNumber} Bill
              </h2>
              <button
                onClick={() => setPayModalOpen(false)}
                className="rounded-full bg-emerald-100 p-2 text-[#4B6356]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-white p-4 text-sm">
              <div className="flex justify-between text-[#4B6356]">
                <span>{unpaidOrders.length} Order(s) Total</span>
                <span className="font-bold text-[#14221B]">₹{unpaidTotal}</span>
              </div>
              <div className="mt-3">
                <div className="mb-1.5 text-xs font-bold text-[#647D6F]">Add Staff Tip</div>
                <div className="grid grid-cols-4 gap-2">
                  {[0, 30, 50, 100].map((amt) => (
                    <button
                      key={amt}
                      onClick={() => setTipAmount(amt)}
                      className={`rounded-xl border py-1.5 text-xs font-bold ${tipAmount === amt
                        ? 'border-[#059669] bg-emerald-50 text-[#059669]'
                        : 'border-emerald-100 bg-[#F7FBF8] text-[#4B6356]'
                        }`}
                    >
                      {amt === 0 ? 'No Tip' : `₹${amt}`}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex justify-between border-t border-emerald-100 pt-3 text-base font-extrabold text-[#14221B]">
                <span>Grand Total</span>
                <span>₹{unpaidTotal + tipAmount}</span>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#647D6F]">
                Payment Method
              </div>
              {[
                { id: 'upi', label: 'UPI / GPay / PhonePe', icon: Smartphone },
                { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
                { id: 'wallet', label: 'Digital Wallet', icon: Wallet }
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    onClick={() => setPaymentMethod(m.id)}
                    className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-bold transition ${paymentMethod === m.id
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                      : 'border-emerald-100 bg-white text-[#14221B]'
                      }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              disabled={isPaying}
              onClick={handleCompletePayment}
              className="mt-5 w-full rounded-2xl bg-emerald-600 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-emerald-700"
            >
              {isPaying ? 'Processing Payment...' : `Pay ₹${unpaidTotal + tipAmount} Securely`}
            </button>
          </div>
        </div>
      )}

      {/* Direct Post-Payment Rating Modal */}
      {ratingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-[#F7FBF8] p-6 shadow-2xl">
            {reviewSubmitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Heart className="h-7 w-7 fill-emerald-600" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#14221B]">
                  Thank You for Dining!
                </h3>
                <p className="mt-1 text-sm text-[#4B6356]">
                  Your rating has been shared with our team.
                </p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit}>
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                      Payment Successful ✓
                    </span>
                    <h2 className="font-display text-2xl font-bold text-[#14221B]">
                      Rate Your Experience
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRatingModalOpen(false)}
                    className="rounded-full bg-emerald-100 p-2 text-[#4B6356]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Overall Stars */}
                <div className="rounded-2xl border border-emerald-100 bg-white p-4 text-center">
                  <div className="text-xs font-bold text-[#647D6F]">Overall Experience</div>
                  <div className="mt-2 flex justify-center gap-2">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => {
                          setStars(n);
                          setFoodStars(n);
                          setServiceStars(n);
                        }}
                        className="transition hover:scale-110"
                      >
                        <Star
                          className={`h-8 w-8 ${n <= stars ? 'fill-amber-400 text-amber-400' : 'text-emerald-200'
                            }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Tags */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {REVIEW_TAGS.map((tag) => {
                    const active = selectedTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() =>
                          setSelectedTags((prev) =>
                            prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
                          )
                        }
                        className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${active
                          ? 'bg-[#059669] text-white'
                          : 'border border-emerald-100 bg-white text-[#4B6356]'
                          }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>

                <textarea
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share what you loved about the food or 3D menu..."
                  className="mt-4 w-full rounded-2xl border border-emerald-200 bg-white p-3 text-sm focus:border-[#059669] focus:outline-none"
                />

                <button
                  type="submit"
                  className="mt-4 w-full rounded-2xl bg-[#059669] py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-[#047857]"
                >
                  Submit Rating
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
