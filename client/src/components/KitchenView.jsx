import React from 'react';
import { CheckCircle2, ChefHat, Clock, Flame } from 'lucide-react';

export default function KitchenView({ orders, onUpdateStatus }) {
  const queued = orders.filter((o) => o.status === 'approved');
  const baking = orders.filter((o) => o.status === 'baking');
  const delivered = orders.filter((o) => o.status === 'delivered').slice(0, 6);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#1F1A17]">
            Cooking Department (Kitchen Display)
          </h1>
          <p className="text-sm text-[#6B5E54]">
            Approved orders arrive here instantly. Updating status notifies the customer’s table live.
          </p>
        </div>

        <div className="flex gap-3 text-xs font-bold">
          <span className="rounded-xl bg-amber-100 px-3.5 py-2 text-amber-900">
            Queued: {queued.length}
          </span>
          <span className="rounded-xl bg-orange-100 px-3.5 py-2 text-[#C2410C]">
            Baking Food: {baking.length}
          </span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Column 1: Approved & Ready to Cook */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <ChefHat className="h-5 w-5 text-[#E85D2A]" />
            <h2 className="text-lg font-extrabold text-[#1F1A17]">
              Approved Queue ({queued.length})
            </h2>
          </div>

          {queued.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-orange-200 bg-white p-8 text-center text-sm text-[#8C7B6E]">
              No approved orders waiting. New orders appear here once Reception approves them.
            </div>
          ) : (
            queued.map((order) => (
              <div
                key={order.id}
                className="rounded-3xl border border-orange-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="rounded-xl bg-[#1F1A17] px-3 py-1 text-sm font-extrabold text-white">
                      Table {order.tableNumber}
                    </span>
                    <span className="text-xs font-bold text-[#8C7B6E]">{order.id}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#8C7B6E]">
                    <Clock className="h-3.5 w-3.5" />
                    {new Date(order.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>

                <div className="mb-4 space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="rounded-2xl bg-[#FFFBF5] p-3">
                      <div className="text-sm font-extrabold text-[#1F1A17]">
                        {item.quantity}× {item.name}{' '}
                        <span className="font-semibold text-[#8C7B6E]">({item.size})</span>
                      </div>
                      {item.toppings?.length > 0 && (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {item.toppings.map((t) => (
                            <span
                              key={t.id}
                              className="rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-bold text-[#C2410C]"
                            >
                              + {t.name}
                            </span>
                          ))}
                        </div>
                      )}
                      {item.notes && (
                        <div className="mt-1 text-xs font-semibold text-amber-800">
                          Chef Note: {item.notes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => onUpdateStatus(order.id, 'baking')}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#E85D2A] py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#D44D1C]"
                >
                  <Flame className="h-4 w-4" />
                  Start Baking / Cooking
                </button>
              </div>
            ))
          )}
        </div>

        {/* Column 2: Currently Baking Food */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-amber-600" />
            <h2 className="text-lg font-extrabold text-[#1F1A17]">
              Currently Baking Food ({baking.length})
            </h2>
          </div>

          {baking.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-orange-200 bg-white p-8 text-center text-sm text-[#8C7B6E]">
              Nothing currently on the stove/oven.
            </div>
          ) : (
            baking.map((order) => (
              <div
                key={order.id}
                className="rounded-3xl border-2 border-amber-400 bg-amber-50/40 p-5 shadow-sm"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="rounded-xl bg-amber-600 px-3 py-1 text-sm font-extrabold text-white">
                      Table {order.tableNumber}
                    </span>
                    <span className="text-xs font-bold text-[#8C7B6E]">{order.id}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-800">
                    <Flame className="h-3.5 w-3.5 animate-pulse" />
                    Baking Food
                  </span>
                </div>

                <div className="mb-4 space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="rounded-2xl bg-white p-3">
                      <div className="text-sm font-extrabold text-[#1F1A17]">
                        {item.quantity}× {item.name} ({item.size})
                      </div>
                      {item.toppings?.length > 0 && (
                        <div className="mt-1 text-xs font-semibold text-[#C2410C]">
                          Toppings: {item.toppings.map((t) => t.name).join(', ')}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => onUpdateStatus(order.id, 'delivered')}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Mark Ready & Delivered to Table
                </button>
              </div>
            ))
          )}

          {/* Recently Delivered */}
          {delivered.length > 0 && (
            <div className="pt-4">
              <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#8C7B6E]">
                Recently Delivered
              </h3>
              <div className="space-y-2">
                {delivered.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between rounded-2xl border border-emerald-100 bg-white px-4 py-2.5 text-xs"
                  >
                    <span className="font-bold text-[#1F1A17]">
                      Table {order.tableNumber} • {order.id}
                    </span>
                    <span className="font-bold text-emerald-600">Delivered ✓</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
