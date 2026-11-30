import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Check, Copy, ExternalLink, Nfc, Plus, Printer, Trash2 } from 'lucide-react';

export default function TableQRManager({
  tables,
  networkIp,
  onAddTable,
  onDeleteTable,
  onPreviewTable
}) {
  const defaultOrigin =
    typeof window !== 'undefined' && window.location.hostname === 'localhost' && networkIp !== 'localhost'
      ? `http://${networkIp}:3000`
      : typeof window !== 'undefined'
        ? window.location.origin
        : 'http://localhost:3000';

  const [baseUrl, setBaseUrl] = useState(defaultOrigin);
  const [newNum, setNewNum] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (url, id) => {
    navigator.clipboard?.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newNum) return;
    await onAddTable({ number: Number(newNum), label: newLabel || `Table ${newNum}`, seats: 4 });
    setNewNum('');
    setNewLabel('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#1F1A17]">
            Table QR & NFC Tap Stickers
          </h1>
          <p className="text-sm text-[#6B5E54]">
            Print QR stickers or program NFC mobile tap tags for each table. Scanning auto-detects the table number!
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#1F1A17] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#332B26]"
        >
          <Printer className="h-4 w-4" />
          Print All Table Stickers
        </button>
      </div>

      {/* Base URL & Add Table Controls */}
      <div className="mb-6 grid gap-4 rounded-3xl border border-orange-100 bg-white p-5 shadow-sm md:grid-cols-2 print:hidden">
        <div>
          <label className="text-xs font-extrabold uppercase tracking-wider text-[#8C7B6E]">
            Live Restaurant URL (Embedded in QR & NFC Tags)
          </label>
          <input
            type="text"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value.replace(/\/$/, ''))}
            className="mt-1.5 w-full rounded-xl border border-orange-200 bg-[#FFFBF5] px-3.5 py-2 text-sm font-semibold text-[#1F1A17] focus:border-[#E85D2A] focus:outline-none"
          />
          <p className="mt-1 text-[11px] text-[#8C7B6E]">
            Tip: On the same Wi-Fi, phones can scan{' '}
            <button
              type="button"
              onClick={() => setBaseUrl(`http://${networkIp}:3000`)}
              className="font-bold text-[#E85D2A] underline"
            >
              http://{networkIp}:3000
            </button>{' '}
            or your live deployed domain.
          </p>
        </div>

        <form onSubmit={handleCreate} className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <div className="w-full sm:w-24">
            <label className="text-xs font-extrabold uppercase tracking-wider text-[#8C7B6E]">
              Table #
            </label>
            <input
              type="number"
              min="1"
              value={newNum}
              onChange={(e) => setNewNum(e.target.value)}
              placeholder="11"
              className="mt-1.5 w-full rounded-xl border border-orange-200 bg-[#FFFBF5] px-3 py-2 text-sm font-semibold focus:border-[#E85D2A] focus:outline-none"
            />
          </div>
          <div className="w-full sm:flex-1">
            <label className="text-xs font-extrabold uppercase tracking-wider text-[#8C7B6E]">
              Label
            </label>
            <input
              type="text"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="e.g. Garden 11"
              className="mt-1.5 w-full rounded-xl border border-orange-200 bg-[#FFFBF5] px-3 py-2 text-sm font-semibold focus:border-[#E85D2A] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#E85D2A] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#D44D1C] sm:w-auto"
          >
            <Plus className="h-4 w-4" />
            Add Table
          </button>
        </form>
      </div>

      {/* Stickers Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {tables.map((t) => {
          const tableUrl = `${baseUrl}/?table=${t.number}`;
          return (
            <div
              key={t.id}
              className="flex flex-col items-center rounded-3xl border border-orange-200 bg-white p-5 text-center shadow-sm"
            >
              <div className="mb-1 flex w-full items-center justify-between print:hidden">
                <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-bold text-[#C2410C]">
                  <Nfc className="h-3 w-3" /> {t.nfcTagId}
                </span>
                <button
                  onClick={() => onDeleteTable(t.number)}
                  title="Remove table"
                  className="rounded-lg p-1 text-[#A89A8E] hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <h3 className="mt-1 font-display text-xl font-bold text-[#1F1A17]">{t.label}</h3>
              <p className="mb-3 text-xs font-semibold text-[#8C7B6E]">
                Scan QR or Tap Phone for 3D Menu
              </p>

              <div className="rounded-2xl border border-orange-100 bg-[#FFFBF5] p-3">
                <QRCodeSVG value={tableUrl} size={148} fgColor="#1F1A17" bgColor="#FFFBF5" />
              </div>

              <div className="mt-3 w-full truncate rounded-xl bg-orange-50/70 px-2.5 py-1.5 text-[11px] font-mono text-[#6B5E54]">
                {tableUrl}
              </div>

              <div className="mt-3 flex w-full gap-2 print:hidden">
                <button
                  onClick={() => handleCopy(tableUrl, t.id)}
                  className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-orange-200 py-2 text-xs font-bold text-[#1F1A17] hover:bg-orange-50"
                >
                  {copiedId === t.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy NFC URL
                    </>
                  )}
                </button>
                <button
                  onClick={() => onPreviewTable(t.number)}
                  className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-[#E85D2A] py-2 text-xs font-bold text-white hover:bg-[#D44D1C]"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Open Menu
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
