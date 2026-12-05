'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DEMO_INCIDENTS } from '@/lib/demo-data';

interface NavItem {
  name: string;
  path: string;
  icon: string;
  badge?: number;
}

const NAV_ITEMS: NavItem[] = [
  { name: 'Command Center', path: '/', icon: '⊞' },
  { name: 'Incidents', path: '/incidents', icon: '▲', badge: DEMO_INCIDENTS.length },
  { name: 'Threat Hunting', path: '/hunt', icon: '⌖' },
  { name: 'Event Explorer', path: '/events', icon: '≡' },
  { name: 'Detection Rules', path: '/rules', icon: '⛨' },
  { name: 'Investigation Runs', path: '/runs', icon: '↻' },
  { name: 'Threat Intelligence', path: '/intel', icon: '◎' },
  { name: 'Entities', path: '/entities', icon: '⚇' },
  { name: 'Reports', path: '/reports', icon: '▤' },
  { name: 'Data Sources', path: '/sources', icon: '⑂' },
  { name: 'Settings', path: '/settings', icon: '⚙' },
];

export function NavigationRail() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isRouteActive = (path: string) =>
    pathname === path || (path !== '/' && pathname.startsWith(path));

  return (
    <>
      {/* Mobile Header Trigger */}
      <button
        type="button"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle navigation menu"
        className="md:hidden fixed top-3 left-3 z-50 w-9 h-9 flex items-center justify-center bg-[#0D1117] border border-[#27343B] text-[#00D9E8] font-mono text-lg"
      >
        {mobileOpen ? '✕' : '☰'}
      </button>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/70 z-30"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Vertical Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-40 flex flex-col border-r border-[#27343B] bg-[#07090D] shrink-0 transition-all duration-150 select-none ${
          collapsed ? 'w-[70px]' : 'w-60'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        {/* Brand Header */}
        <div className="h-14 flex items-center justify-between px-3.5 border-b border-[#27343B]">
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 flex items-center justify-center bg-[#00D9E8]/15 border border-[#00D9E8] text-[#00D9E8] font-black text-lg shrink-0">
              Δ
            </div>
            {!collapsed && (
              <div className="flex flex-col leading-none min-w-0">
                <span className="text-sm font-bold tracking-wider text-[#E8F0F3]">DETECTIVE</span>
                <span className="text-[9px] font-mono text-[#00D9E8] tracking-widest mt-0.5 truncate">
                  THREAT HUNTING PLATFORM
                </span>
              </div>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden md:flex w-6 h-6 items-center justify-center text-xs font-mono text-[#63717F] hover:text-[#E8F0F3] border border-transparent hover:border-[#27343B]"
          >
            {collapsed ? '»' : '«'}
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.path);
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? item.name : undefined}
                className={`group relative flex items-center justify-between px-2.5 py-2 text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-[#39F56A] text-[#07090D] border-[#39F56A] font-bold shadow-[2px_2px_0px_rgba(0,217,232,0.4)]'
                    : 'border-transparent text-[#9AA8B5] hover:text-[#E8F0F3] hover:bg-[#111820] hover:border-[#27343B]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={`text-sm font-mono shrink-0 ${active ? 'text-[#07090D]' : 'text-[#00D9E8]'}`}>
                    {item.icon}
                  </span>
                  {!collapsed && <span className="truncate">{item.name}</span>}
                </div>

                {!collapsed && item.badge !== undefined && (
                  <span
                    className={`px-1.5 py-0.5 text-[10px] font-mono font-bold ${
                      active
                        ? 'bg-[#07090D] text-[#39F56A]'
                        : 'bg-[#FF414B] text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}

                {collapsed && (
                  <div className="pointer-events-none hidden md:block absolute left-16 whitespace-nowrap bg-[#0D1117] border border-[#00D9E8] text-xs font-mono px-2.5 py-1.5 text-[#E8F0F3] opacity-0 group-hover:opacity-100 z-50">
                    {item.name}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Demo Environment Card */}
        <div className="p-2.5 border-t border-[#27343B]">
          {!collapsed ? (
            <div className="border border-[#39F56A]/40 bg-[#39F56A]/5 p-2.5">
              <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#39F56A]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#39F56A]" />
                DEMO ENVIRONMENT
              </div>
              <p className="text-[10px] text-[#9AA8B5] mt-1 leading-snug">
                Synthetic security data for academic demonstration
              </p>
            </div>
          ) : (
            <div
              title="Demo Environment: Synthetic security data"
              className="flex justify-center py-1.5"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#39F56A]" />
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
