'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DEMO_INCIDENTS } from '@/lib/demo-data';

export function NavigationRail() {
  const pathname = usePathname();

  const links = [
    { name: 'Command Center', path: '/', icon: '◱' },
    { name: 'Incidents', path: '/incidents', icon: '⚠', badge: DEMO_INCIDENTS.length },
    { name: 'Threat Hunting', path: '/hunt', icon: '⌖' },
    { name: 'Event Explorer', path: '/events', icon: '≡' },
    { name: 'Detection Rules', path: '/rules', icon: '⚙' },
    { name: 'Investigation Runs', path: '/runs', icon: '▶' },
    { name: 'Threat Intelligence', path: '/intel', icon: '◈' },
    { name: 'Entities', path: '/entities', icon: '◎' },
    { name: 'Reports', path: '/reports', icon: '▤' },
    { name: 'Data Sources', path: '/sources', icon: '⊞' },
    { name: 'Settings', path: '/settings', icon: '⛭' },
  ];

  return (
    <nav className="w-16 md:w-56 flex flex-col border-r border-[#27343B] bg-[#07090D] shrink-0 h-full select-none z-30">
      {/* Brand Header */}
      <div className="h-14 flex items-center justify-center md:justify-start md:px-4 gap-3 border-b border-[#27343B]">
        <div className="relative font-black text-2xl tracking-tighter text-[#00D9E8] shrink-0">
          Δ
        </div>
        <div className="hidden md:flex flex-col leading-tight">
          <span className="text-sm font-mono font-bold text-[#E8F0F3] tracking-wider">DETECTIVE</span>
          <span className="text-[9px] font-mono text-[#63717F] tracking-widest">THREAT HUNTING PLATFORM</span>
        </div>
      </div>

      {/* Nav Links */}
      <div className="flex-1 overflow-y-auto flex flex-col py-3 px-2 gap-1">
        {links.map((link) => {
          const isActive = pathname === link.path || (link.path !== '/' && pathname.startsWith(link.path));
          return (
            <Link
              key={link.path}
              href={link.path}
              className={`group flex items-center justify-center md:justify-between px-2 md:px-3 py-2 border transition-colors ${
                isActive
                  ? 'border-[#39F56A] bg-[#39F56A]/15 text-[#39F56A]'
                  : 'border-transparent text-[#9AA8B5] hover:text-[#E8F0F3] hover:border-[#27343B] hover:bg-[#0D1117]'
              }`}
              title={link.name}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-base font-mono shrink-0">{link.icon}</span>
                <span className="hidden md:inline text-xs font-medium tracking-wide truncate">{link.name}</span>
              </div>
              {link.badge !== undefined && (
                <span className="hidden md:inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-mono font-bold bg-[#FF414B] text-[#07090D]">
                  {link.badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Demo Environment Footer */}
      <div className="p-3 border-t border-[#27343B] bg-[#0D1117]">
        <div className="hidden md:block border border-[#39F56A]/40 bg-[#39F56A]/10 px-2.5 py-2">
          <div className="text-[10px] font-mono font-bold text-[#39F56A] tracking-wider">DEMO ENVIRONMENT</div>
          <div className="text-[10px] text-[#9AA8B5] mt-0.5 leading-snug">
            Synthetic security data for academic demonstration
          </div>
        </div>
        <div className="md:hidden flex justify-center">
          <span className="w-2 h-2 rounded-full bg-[#39F56A]" title="Demo Environment" />
        </div>
      </div>
    </nav>
  );
}
