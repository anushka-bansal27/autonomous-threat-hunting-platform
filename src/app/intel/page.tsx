'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DEMO_THREAT_INTEL, ThreatIntelIndicator } from '@/lib/demo-data';

export default function ThreatIntelPage() {
  const [indicators] = useState<ThreatIntelIndicator[]>(DEMO_THREAT_INTEL);
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'IP' | 'CVE' | 'DOMAIN'>('ALL');
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);

  const visible = indicators.filter((i) => typeFilter === 'ALL' || i.type === typeFilter);

  const handleLiveSync = async () => {
    setSyncing(true);
    setSyncMessage(null);
    try {
      const res = await fetch('/api/live-threats', { method: 'POST' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setSyncMessage(data.message || 'Pulled live CISA KEV and Abuse.ch feeds.');
    } catch {
      setSyncMessage('Static hosting mode: showing built-in demo & reference indicators. Run locally with npm run dev for live CISA/Abuse.ch HTTP fetch.');
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="p-4 md:p-6 max-w-[1600px] mx-auto space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#27343B] pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#E8F0F3]">THREAT INTELLIGENCE</h1>
          <p className="text-xs md:text-sm text-[#9AA8B5] mt-1">
            External threat watchlists and reference catalogs, clearly separated from synthetic demo indicators.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLiveSync}
          disabled={syncing}
          className="px-4 py-2 border border-[#00D9E8] bg-[#00D9E8]/10 text-[#00D9E8] hover:bg-[#00D9E8] hover:text-[#07090D] font-mono text-xs font-bold transition-colors cursor-pointer"
        >
          {syncing ? 'SYNCING FEEDS...' : '↻ SYNC CISA & ABUSE.CH FEEDS'}
        </button>
      </div>

      {syncMessage && (
        <div className="border border-[#00D9E8] bg-[#111820] px-4 py-2.5 text-xs font-mono text-[#E8F0F3]">
          {syncMessage}
        </div>
      )}

      <div className="flex items-center gap-2">
        {(['ALL', 'IP', 'CVE', 'DOMAIN'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTypeFilter(t)}
            className={`px-3 py-1.5 text-xs font-mono border cursor-pointer ${
              typeFilter === t
                ? 'border-[#00D9E8] bg-[#00D9E8]/15 text-[#00D9E8] font-bold'
                : 'border-[#27343B] bg-[#111820] text-[#9AA8B5]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="panel overflow-x-auto">
        <table className="w-full data-table text-xs">
          <thead>
            <tr>
              <th>Indicator</th>
              <th>Type</th>
              <th>Source</th>
              <th>Category</th>
              <th>Confidence</th>
              <th>Matched Events</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="font-mono font-bold text-[#E8F0F3]">{item.indicator}</div>
                  <div className="text-[11px] text-[#9AA8B5] mt-0.5">{item.notes}</div>
                </td>
                <td className="font-mono text-[#00D9E8]">{item.type}</td>
                <td>
                  <span className="text-[#E8F0F3]">{item.source}</span>
                  <span
                    className={`ml-2 px-1.5 py-0.5 text-[10px] font-mono border ${
                      item.synthetic
                        ? 'border-[#FFB020]/50 text-[#FFB020] bg-[#FFB020]/10'
                        : 'border-[#39F56A]/50 text-[#39F56A] bg-[#39F56A]/10'
                    }`}
                  >
                    {item.synthetic ? 'SYNTHETIC DEMO' : 'PUBLIC REFERENCE'}
                  </span>
                </td>
                <td className="text-[#9AA8B5]">{item.category}</td>
                <td className="font-mono font-bold text-[#E8F0F3]">{item.confidence}</td>
                <td className="font-mono text-[#E8F0F3]">{item.related_events}</td>
                <td>
                  {item.type === 'IP' ? (
                    <Link
                      href={`/hunt?entityType=IP&entityValue=${encodeURIComponent(item.indicator)}`}
                      className="font-mono text-[#00D9E8] hover:underline"
                    >
                      HUNT IP →
                    </Link>
                  ) : (
                    <span className="font-mono text-[#63717F]">CATALOG REF</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
