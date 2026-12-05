'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DEMO_INCIDENTS } from '@/lib/demo-data';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Command Center',
  '/incidents': 'Incidents',
  '/hunt': 'Threat Hunting',
  '/events': 'Event Explorer',
  '/rules': 'Detection Rules',
  '/runs': 'Investigation Runs',
  '/intel': 'Threat Intelligence',
  '/entities': 'Entities',
  '/reports': 'Reports',
  '/sources': 'Data Sources',
  '/settings': 'Settings',
};

export function TopCommandBar() {
  const pathname = usePathname();
  const [notifOpen, setNotifOpen] = useState(false);

  const basePath = '/' + (pathname.split('/')[1] || '');
  const currentLabel =
    pathname.startsWith('/incidents/') && pathname !== '/incidents'
      ? `Incident Investigation (${pathname.split('/')[2]})`
      : ROUTE_TITLES[basePath] || 'Workspace';

  return (
    <header className="h-14 border-b border-[#27343B] bg-[#0D1117] px-4 md:px-6 flex items-center justify-between gap-4 shrink-0 no-print">
      {/* Left: Breadcrumbs & System Label */}
      <div className="flex items-center gap-3 min-w-0 pl-10 md:pl-0">
        <span className="hidden lg:inline-block font-mono text-xs text-[#39F56A] tracking-wide">
          [ Autonomous Cyber Threat Hunting System ]
        </span>
        <div className="flex items-center gap-2 text-xs font-mono text-[#9AA8B5] truncate">
          <Link href="/" className="hover:text-[#00D9E8] transition-colors">
            DETECTIVE
          </Link>
          <span className="text-[#63717F]">/</span>
          <span className="text-[#E8F0F3] font-semibold truncate">{currentLabel}</span>
        </div>
      </div>

      {/* Right: Environment Status, Notifications, Analyst */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 border border-[#39F56A]/50 bg-[#39F56A]/10 text-[11px] font-mono text-[#39F56A]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#39F56A]" />
          DEMO DATASET ACTIVE
        </div>

        <span className="hidden md:inline-block px-2 py-1 border border-[#27343B] bg-[#111820] text-[11px] font-mono text-[#9AA8B5]">
          v1.0 (MVP)
        </span>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen(!notifOpen)}
            aria-label="Recent alerts"
            className="relative w-8 h-8 flex items-center justify-center border border-[#27343B] bg-[#111820] text-[#9AA8B5] hover:text-[#00D9E8] hover:border-[#00D9E8] transition-colors cursor-pointer"
          >
            <span className="text-sm">🔔</span>
            <span className="absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center bg-[#FF414B] text-white text-[9px] font-mono font-bold">
              {DEMO_INCIDENTS.length}
            </span>
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-72 border border-[#27343B] bg-[#0D1117] shadow-2xl z-50 p-3 space-y-2">
              <div className="flex items-center justify-between border-b border-[#27343B] pb-1.5">
                <span className="text-xs font-mono font-bold text-[#E8F0F3]">ACTIVE ALERTS</span>
                <button
                  type="button"
                  onClick={() => setNotifOpen(false)}
                  className="text-xs font-mono text-[#63717F] hover:text-[#E8F0F3]"
                >
                  ✕
                </button>
              </div>
              {DEMO_INCIDENTS.map((inc) => (
                <Link
                  key={inc.id}
                  href={`/incidents/${inc.id}`}
                  onClick={() => setNotifOpen(false)}
                  className="block p-2 border border-[#27343B] bg-[#111820] hover:border-[#00D9E8] transition-colors"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-[#FF414B] font-bold">{inc.severity}</span>
                    <span className="text-[#9AA8B5]">Risk {inc.risk_score}</span>
                  </div>
                  <div className="text-xs text-[#E8F0F3] font-medium mt-0.5 truncate">
                    {inc.title}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Analyst Badge */}
        <div className="flex items-center gap-2 pl-2 border-l border-[#27343B]">
          <div className="w-7 h-7 flex items-center justify-center bg-[#00D9E8]/15 border border-[#00D9E8] text-[#00D9E8] text-xs font-mono font-bold">
            AA
          </div>
          <div className="hidden md:flex flex-col leading-tight">
            <span className="text-xs font-semibold text-[#E8F0F3]">Analyst</span>
            <span className="text-[10px] font-mono text-[#9AA8B5]">SOC Operator</span>
          </div>
        </div>
      </div>
    </header>
  );
}
