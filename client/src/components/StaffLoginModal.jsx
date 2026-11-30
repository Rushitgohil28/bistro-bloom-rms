import React, { useState } from 'react';
import { BellRing, ChefHat, Lock, ShieldCheck, X } from 'lucide-react';

export default function StaffLoginModal({
  defaultRole = 'reception',
  onSuccess,
  onClose,
  isFullPage = false
}) {
  const [role, setRole] = useState(defaultRole);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, pin })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Incorrect PIN');
        return;
      }
      onSuccess(data.token, data.role);
    } catch {
      setError('Connection failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const card = (
    <div className="w-full max-w-md rounded-3xl border border-emerald-100 bg-[#F7FBF8] p-6 shadow-2xl">
      <div className="mb-5 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#14221B] text-white">
            <ShieldCheck className="h-5 w-5 text-[#FCD34D]" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-[#14221B]">Staff Portal Login</h2>
            <p className="text-xs text-[#4B6356]">Authorized Reception & Kitchen staff only</p>
          </div>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-emerald-100 p-2 text-[#4B6356] hover:bg-emerald-200"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#647D6F]">
            Select Department
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setRole('reception')}
              className={`flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-xs font-bold transition ${
                role === 'reception'
                  ? 'border-[#059669] bg-emerald-50 text-[#065F46]'
                  : 'border-emerald-100 bg-white text-[#4B6356]'
              }`}
            >
              <BellRing className="h-5 w-5" />
              <span>Reception & Admin</span>
            </button>
            <button
              type="button"
              onClick={() => setRole('kitchen')}
              className={`flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-xs font-bold transition ${
                role === 'kitchen'
                  ? 'border-[#059669] bg-emerald-50 text-[#065F46]'
                  : 'border-emerald-100 bg-white text-[#4B6356]'
              }`}
            >
              <ChefHat className="h-5 w-5" />
              <span>Cooking Dept</span>
            </button>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#647D6F]">
            Enter Staff PIN
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#758E80]" />
            <input
              type="password"
              inputMode="numeric"
              autoFocus
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Enter 4-digit PIN"
              className="w-full rounded-2xl border border-emerald-200 bg-white py-3 pl-10 pr-4 text-sm font-bold tracking-widest text-[#14221B] focus:border-[#059669] focus:outline-none"
            />
          </div>
          {error && <p className="mt-1.5 text-xs font-bold text-red-600">{error}</p>}
          <p className="mt-2 text-[11px] text-[#647D6F]">
            Default PINs — Reception: <strong className="text-[#14221B]">1111</strong> • Kitchen:{' '}
            <strong className="text-[#14221B]">2222</strong>
          </p>
        </div>

        <button
          type="submit"
          disabled={loading || !pin}
          className="w-full rounded-2xl bg-[#14221B] py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-[#332B26] disabled:opacity-50"
        >
          {loading ? 'Verifying...' : 'Unlock Staff Dashboard'}
        </button>
      </form>
    </div>
  );

  if (isFullPage) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center px-4 py-10">{card}</div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
      {card}
    </div>
  );
}
