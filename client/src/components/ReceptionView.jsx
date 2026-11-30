import React, { useEffect, useState } from 'react';
import {
  BellRing,
  Check,
  CheckCircle2,
  ChefHat,
  CreditCard,
  Flame,
  Star,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { playReceptionAlarm } from '../utils/sound';

export default function ReceptionView({
  orders,
  reviews,
  soundEnabled,
  onToggleSound,
  onUpdateStatus
}) {
  const pendingOrders = orders.filter((o) => o.status === 'pending');
  const activeOrders = orders.filter((o) => ['approved', 'baking'].includes(o.status));
  const deliveredOrders = orders.filter((o) => o.status === 'delivered');

  const [alarmPulsing, setAlarmPulsing] = useState(false);

  // Repeat gentle reception alarm every 4.5s while pending orders wait for approval
  useEffect(() => {
    if (pendingOrders.length === 0) {
      setAlarmPulsing(false);
      return;
    }
    setAlarmPulsing(true);
    if (!soundEnabled) return;

    const interval = setInterval(() => {
      playReceptionAlarm();
    }, 4500);

    return () => clearInterval(interval);
  }, [pendingOrders.length, soundEnabled]);

  const totalRevenue = orders
    .filter((o) => o.paymentStatus === 'paid')
    .reduce((sum, o) => sum + o.total + (o.tip || 0), 0);

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.stars, 0) / reviews.length).toFixed(1)
      : '5.0';

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6">
      {/* Header & Sound Controls */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#1F1A17]">
            Reception Command Desk
          </h1>
          <p className="text-sm text-[#6B5E54]">
            Live table order alerts, approval queue, billing status & guest ratings.
          </p>
        </div>

        <div className="flex w-full items-center gap-2.5 sm:w-auto">
          <button
            onClick={() => playReceptionAlarm()}
            className="flex-1 rounded-xl border border-orange-200 bg-white px-3.5 py-2 text-xs font-bold text-[#1F1A17] shadow-sm hover:bg-orange-50 sm:flex-none"
          >
            Test Bell
          </button>
          <button
            onClick={onToggleSound}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-bold shadow-sm transition sm:flex-none ${
              soundEnabled
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-red-100 text-red-700 hover:bg-red-200'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            {soundEnabled ? 'Alarm ON' : 'Muted'}
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
          <div className="text-xs font-bold text-[#8C7B6E]">Pending Approval</div>
          <div className="mt-1 text-2xl font-extrabold text-[#E85D2A]">
            {pendingOrders.length}
          </div>
        </div>
        <div className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
          <div className="text-xs font-bold text-[#8C7B6E]">In Kitchen</div>
          <div className="mt-1 text-2xl font-extrabold text-amber-600">
            {activeOrders.length}
          </div>
        </div>
        <div className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
          <div className="text-xs font-bold text-[#8C7B6E]">Paid Revenue</div>
          <div className="mt-1 text-2xl font-extrabold text-emerald-600">₹{totalRevenue}</div>
        </div>
        <div className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
          <div className="text-xs font-bold text-[#8C7B6E]">Guest Rating</div>
          <div className="mt-1 flex items-center gap-1.5 text-2xl font-extrabold text-[#1F1A17]">
            <span>{avgRating}</span>
            <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
            <span className="text-xs font-semibold text-[#8C7B6E]">({reviews.length})</span>
          </div>
        </div>
      </div>

      {/* RINGING ALARM SECTION: Pending Orders */}
      {pendingOrders.length > 0 && (
        <div
          className={`mb-8 rounded-3xl border-2 border-[#E85D2A] bg-gradient-to-r from-orange-50 to-amber-50 p-5 shadow-lg ${
            alarmPulsing ? 'animate-alarm-ring' : ''
          }`}
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E85D2A] text-white">
              <BellRing className="h-6 w-6 animate-bounce" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-[#C2410C]">
                Incoming Table Order Alarm ({pendingOrders.length})
              </h2>
              <p className="text-xs font-medium text-[#7C2D12]">
                Approve order to immediately send it to the Cooking Department.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {pendingOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-orange-200 bg-white p-4 shadow-sm"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="rounded-xl bg-[#E85D2A] px-3 py-1 text-sm font-extrabold text-white">
                      Table {order.tableNumber}
                    </span>
                    <span className="text-xs font-bold text-[#6B5E54]">{order.id}</span>
                  </div>
                  <span className="text-base font-extrabold text-[#1F1A17]">₹{order.total}</span>
                </div>

                <ul className="mb-4 space-y-2 text-sm">
                  {order.items.map((item, idx) => (
                    <li key={idx} className="rounded-xl bg-[#FFFBF5] px-3 py-2">
                      <div className="flex justify-between font-bold text-[#1F1A17]">
                        <span>
                          {item.quantity}× {item.name} ({item.size})
                        </span>
                        <span>₹{item.totalPrice}</span>
                      </div>
                      {item.toppings?.length > 0 && (
                        <div className="mt-1 text-xs text-[#C2410C]">
                          Toppings: {item.toppings.map((t) => t.name).join(', ')}
                        </div>
                      )}
                      {item.notes && (
                        <div className="mt-0.5 text-xs italic text-[#6B5E54]">Note: {item.notes}</div>
                      )}
                    </li>
                  ))}
                </ul>

                <div className="flex gap-2">
                  <button
                    onClick={() => onUpdateStatus(order.id, 'approved')}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-emerald-700"
                  >
                    <Check className="h-4 w-4" />
                    Approve & Send to Kitchen
                  </button>
                  <button
                    onClick={() => onUpdateStatus(order.id, 'rejected')}
                    className="flex items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-700 hover:bg-red-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active & Delivered Orders + Reviews Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <h3 className="text-lg font-extrabold text-[#1F1A17]">
            Live Kitchen & Billing Status
          </h3>

          {activeOrders.length === 0 && deliveredOrders.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-orange-200 bg-white p-8 text-center text-sm text-[#8C7B6E]">
              No active or completed orders yet. Scan a table QR to place a test order!
            </div>
          ) : (
            <div className="space-y-3">
              {[...activeOrders, ...deliveredOrders.slice(0, 12)].map((order) => (
                <div
                  key={order.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-orange-100 bg-white p-4 shadow-sm"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-orange-100 px-2.5 py-1 text-xs font-extrabold text-[#C2410C]">
                        Table {order.tableNumber}
                      </span>
                      <span className="text-xs font-bold text-[#6B5E54]">{order.id}</span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          order.status === 'baking'
                            ? 'bg-amber-100 text-amber-800'
                            : order.status === 'delivered'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {order.status === 'baking' && <Flame className="h-3 w-3" />}
                        {order.status === 'approved' && <ChefHat className="h-3 w-3" />}
                        {order.status === 'delivered' && <CheckCircle2 className="h-3 w-3" />}
                        {order.status === 'baking'
                          ? 'Baking Food'
                          : order.status === 'delivered'
                            ? 'Delivered'
                            : 'Queued in Kitchen'}
                      </span>
                    </div>
                    <div className="mt-1.5 text-xs text-[#6B5E54]">
                      {order.items.map((i) => `${i.quantity}× ${i.name}`).join(' • ')}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-sm font-extrabold text-[#1F1A17]">₹{order.total}</div>
                      <div
                        className={`inline-flex items-center gap-1 text-[11px] font-bold ${
                          order.paymentStatus === 'paid' ? 'text-emerald-600' : 'text-amber-700'
                        }`}
                      >
                        <CreditCard className="h-3 w-3" />
                        {order.paymentStatus === 'paid'
                          ? `Paid (${order.paymentMethod?.toUpperCase()})`
                          : 'Unpaid'}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Live Guest Reviews */}
        <div className="space-y-4">
          <h3 className="text-lg font-extrabold text-[#1F1A17]">Recent Guest Ratings</h3>
          {reviews.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-orange-200 bg-white p-6 text-center text-xs text-[#8C7B6E]">
              Guest ratings will appear here right after online bill payment.
            </div>
          ) : (
            <div className="space-y-3">
              {reviews.slice(0, 8).map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#1F1A17]">
                      {rev.customerName || `Table ${rev.tableNumber}`}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: rev.stars }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                  {rev.tags?.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {rev.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-bold text-[#C2410C]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  {rev.comment && (
                    <p className="mt-2 text-xs italic text-[#6B5E54]">“{rev.comment}”</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
