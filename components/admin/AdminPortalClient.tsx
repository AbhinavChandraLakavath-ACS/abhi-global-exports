'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { chillies } from '@/data/chillies';
import {
  PhoneCall,
  MessageCircle,
  CheckCircle2,
  XCircle,
  Clock,
  LogOut,
  DollarSign,
  Save,
  ExternalLink,
} from 'lucide-react';

export interface AdminOrderRow {
  id: string;
  order_code: string;
  order_type: 'BULK_RFQ' | 'SAMPLE_1KG';
  buyer_name: string;
  company_name: string;
  buyer_email: string;
  buyer_phone: string;
  country: string;
  destination_port: string;
  items: { productId?: string; name: string; form?: string; quantityMt?: number }[];
  packaging: string;
  incoterm: string;
  notes: string;
  status: 'PENDING' | 'ACCEPTED' | 'DECLINED';
  admin_notes: string;
  created_at: string;
}

export interface AdminPriceRow {
  product_id: string;
  spot_price_usd_mt: number;
  crop_status: string;
  updated_at?: string | null;
}

interface AdminPortalClientProps {
  adminEmail: string;
  initialOrders: AdminOrderRow[];
  initialPrices: AdminPriceRow[];
}

export default function AdminPortalClient({
  adminEmail,
  initialOrders,
  initialPrices,
}: AdminPortalClientProps) {
  const router = useRouter();
  const [orders, setOrders] = useState<AdminOrderRow[]>(initialOrders);
  const [prices, setPrices] = useState<AdminPriceRow[]>(initialPrices);
  const [filterTab, setFilterTab] = useState<'PENDING' | 'ACCEPTED' | 'DECLINED' | 'ALL'>('PENDING');
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [busyOrderId, setBusyOrderId] = useState<string | null>(null);
  const [savingPriceId, setSavingPriceId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string>('');

  const filteredOrders = orders.filter((o) => (filterTab === 'ALL' ? true : o.status === filterTab));

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 4500);
  };

  const handleDecision = async (orderId: string, status: 'ACCEPTED' | 'DECLINED') => {
    setBusyOrderId(orderId);
    const adminNotes = notesDraft[orderId] ?? orders.find((o) => o.id === orderId)?.admin_notes ?? '';

    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, admin_notes: adminNotes }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setOrders((prev) => prev.map((o) => (o.id === orderId ? data.order : o)));
        showToast(
          status === 'ACCEPTED'
            ? `Order ${data.order.order_code} ACCEPTED — Proforma Summary PDF emailed to buyer.`
            : `Order ${data.order.order_code} marked DECLINED — Revision email sent to buyer.`
        );
      } else {
        showToast(data.error || 'Failed to update order status.');
      }
    } catch {
      showToast('Network error updating order.');
    } finally {
      setBusyOrderId(null);
    }
  };

  const handleSavePrice = async (row: AdminPriceRow) => {
    setSavingPriceId(row.product_id);
    try {
      const res = await fetch('/api/admin/prices', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: row.product_id,
          spot_price_usd_mt: Number(row.spot_price_usd_mt),
          crop_status: row.crop_status,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(`Updated live spot price for ${row.product_id}.`);
      } else {
        showToast(data.error || 'Failed to save spot price.');
      }
    } catch {
      showToast('Network error saving spot price.');
    } finally {
      setSavingPriceId(null);
    }
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    if (supabase) await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white">
      {/* Top Bar */}
      <header className="bg-brand-surface border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h1 className="text-xl font-black tracking-tight flex items-center gap-2">
              ABHI GLOBAL EXPORTS <span className="text-brand-accent text-xs px-2 py-0.5 rounded bg-brand-primary/30">ADMIN</span>
            </h1>
            <p className="text-[11px] text-gray-400">Signed in as {adminEmail}</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs font-bold px-3.5 py-2 rounded-xl border border-white/15 hover:border-brand-accent text-gray-200 inline-flex items-center gap-1.5"
            >
              Public Site <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              onClick={handleSignOut}
              className="text-xs font-extrabold px-4 py-2 rounded-xl bg-white/10 hover:bg-brand-primary text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {toastMsg && (
          <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 px-4 py-3 rounded-2xl text-xs font-bold">
            {toastMsg}
          </div>
        )}

        {/* 1. Bookings Queue */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-2xl font-black">Customer Bookings &amp; Sample Queue</h2>
              <p className="text-xs text-gray-400 mt-0.5">
                Review incoming Bulk RFQs and 1 kg Sample bookings, call buyers directly, and dispatch Proforma Acceptance PDFs.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(['PENDING', 'ACCEPTED', 'DECLINED', 'ALL'] as const).map((tab) => {
                const count = tab === 'ALL' ? orders.length : orders.filter((o) => o.status === tab).length;
                return (
                  <button
                    key={tab}
                    onClick={() => setFilterTab(tab)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all tabular-nums ${
                      filterTab === tab
                        ? 'bg-brand-primary text-white border-brand-primary'
                        : 'bg-brand-surface text-gray-300 border-white/10 hover:border-brand-accent/40'
                    }`}
                  >
                    {tab} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="bg-brand-surface border border-white/10 rounded-2xl p-10 text-center text-xs text-gray-400">
              No bookings in {filterTab} queue right now.
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredOrders.map((order) => {
                const cleanPhone = order.buyer_phone.replace(/[^+\d]/g, '');
                const waPhone = cleanPhone.replace(/^\+/, '');
                const isBusy = busyOrderId === order.id;

                return (
                  <div
                    key={order.id}
                    className="bg-brand-surface border border-white/10 rounded-3xl p-6 space-y-4 shadow-lg"
                  >
                    <div className="flex flex-wrap justify-between items-start gap-2 border-b border-white/10 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-black text-brand-accent">{order.order_code}</span>
                          <span className="text-[10px] font-black px-2 py-0.5 rounded bg-white/10 text-gray-200">
                            {order.order_type === 'SAMPLE_1KG' ? '1 KG SAMPLE' : 'BULK RFQ'}
                          </span>
                        </div>
                        <h3 className="font-black text-lg text-white mt-1">{order.company_name}</h3>
                        <p className="text-xs text-gray-400">
                          {order.buyer_name} • {order.buyer_email}
                        </p>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-black px-2.5 py-1 rounded-full uppercase ${
                          order.status === 'ACCEPTED'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : order.status === 'DECLINED'
                            ? 'bg-red-500/20 text-red-300'
                            : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {order.status === 'ACCEPTED' ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : order.status === 'DECLINED' ? (
                          <XCircle className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                        {order.status}
                      </span>
                    </div>

                    {/* Items & Logistics */}
                    <div className="bg-brand-dark/70 border border-white/10 rounded-2xl p-4 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Destination:</span>
                        <span className="font-bold text-white">
                          {order.destination_port}, {order.country}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Packing / Incoterm:</span>
                        <span className="font-bold text-brand-accent">
                          {order.packaging} • {order.incoterm}
                        </span>
                      </div>
                      <div className="pt-2 border-t border-white/10">
                        <span className="text-gray-400 block mb-1 font-bold uppercase text-[10px]">Requested Varieties:</span>
                        <ul className="space-y-1">
                          {(order.items || []).map((it, idx) => (
                            <li key={idx} className="font-bold text-white">
                              • {it.name} {it.form ? `(${it.form.toUpperCase()})` : ''} —{' '}
                              <span className="text-brand-accent tabular-nums">
                                {order.order_type === 'SAMPLE_1KG' ? '1.0 KG' : `${it.quantityMt || 10} MT`}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      {order.notes && (
                        <div className="pt-2 border-t border-white/10 text-gray-300 italic">
                          &ldquo;{order.notes}&rdquo;
                        </div>
                      )}
                    </div>

                    {/* 1-Tap Call & WhatsApp */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <a
                        href={`tel:${cleanPhone}`}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5"
                      >
                        <PhoneCall className="h-3.5 w-3.5" /> Call {order.buyer_phone}
                      </a>
                      <a
                        href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                          `Hello ${order.buyer_name}, regarding your ABHI GLOBAL EXPORTS booking ${order.order_code}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-extrabold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5"
                      >
                        <MessageCircle className="h-3.5 w-3.5" /> WhatsApp Buyer
                      </a>
                    </div>

                    {/* Admin Notes & Accept/Decline Actions */}
                    <div className="space-y-2.5 pt-1">
                      <textarea
                        rows={2}
                        placeholder="Proforma FOB/CIF price quote, container schedule, or revision note..."
                        value={notesDraft[order.id] ?? order.admin_notes ?? ''}
                        onChange={(e) => setNotesDraft((prev) => ({ ...prev, [order.id]: e.target.value }))}
                        className="w-full bg-brand-dark border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-brand-accent"
                      />

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          onClick={() => handleDecision(order.id, 'ACCEPTED')}
                          disabled={isBusy}
                          className="bg-brand-primary hover:bg-brand-secondary text-white text-xs font-extrabold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 disabled:opacity-50"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          {isBusy ? 'Processing...' : 'Accept & Email PDF'}
                        </button>
                        <button
                          onClick={() => handleDecision(order.id, 'DECLINED')}
                          disabled={isBusy}
                          className="bg-white/10 hover:bg-red-600/80 text-white text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 disabled:opacity-50"
                        >
                          <XCircle className="h-4 w-4" /> Decline / Revise
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* 2. Live Spot Price & Crop Status Manager */}
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-black flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-brand-accent" /> Live Spot Rate &amp; Crop Allocation Manager
            </h2>
            <p className="text-xs text-gray-400">
              Update reference spot prices (USD/MT) and 2026 crop stock badges reflected across the public catalog.
            </p>
          </div>

          <div className="bg-brand-surface border border-white/10 rounded-3xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-brand-dark/80 text-gray-400 uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="p-4">Variety</th>
                    <th className="p-4">Spot Rate (USD / MT)</th>
                    <th className="p-4">Crop Stock Status</th>
                    <th className="p-4 text-right">Save</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {prices.map((row) => {
                    const product = chillies.find((c) => c.id === row.product_id);
                    return (
                      <tr key={row.product_id} className="hover:bg-white/5">
                        <td className="p-4 font-bold text-white">{product?.name || row.product_id}</td>
                        <td className="p-4">
                          <input
                            type="number"
                            value={row.spot_price_usd_mt}
                            onChange={(e) =>
                              setPrices((prev) =>
                                prev.map((p) =>
                                  p.product_id === row.product_id
                                    ? { ...p, spot_price_usd_mt: Number(e.target.value) }
                                    : p
                                )
                              )
                            }
                            className="bg-brand-dark border border-white/15 rounded-lg px-3 py-1.5 w-32 font-black text-brand-accent tabular-nums"
                          />
                        </td>
                        <td className="p-4">
                          <input
                            type="text"
                            value={row.crop_status}
                            onChange={(e) =>
                              setPrices((prev) =>
                                prev.map((p) =>
                                  p.product_id === row.product_id ? { ...p, crop_status: e.target.value } : p
                                )
                              )
                            }
                            className="bg-brand-dark border border-white/15 rounded-lg px-3 py-1.5 w-full max-w-xs text-white"
                          />
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => handleSavePrice(row)}
                            disabled={savingPriceId === row.product_id}
                            className="bg-brand-primary hover:bg-brand-secondary text-white font-bold px-3.5 py-2 rounded-lg inline-flex items-center gap-1 disabled:opacity-50"
                          >
                            <Save className="h-3.5 w-3.5" />
                            {savingPriceId === row.product_id ? 'Saving...' : 'Publish'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
