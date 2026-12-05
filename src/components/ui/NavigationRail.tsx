'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function NavigationRail() {
  const pathname = usePathname();

  const links = [
    { name: 'Home', subtitle: 'Main Overview', path: '/', icon: '◱' },
    { name: 'Break-Ins', subtitle: 'Caught Threats', path: '/incidents', icon: '⚠' },
    { name: 'Live Logs', subtitle: 'All Activity', path: '/events', icon: '≡' },
    { name: 'Search', subtitle: 'Find Clues', path: '/hunt', icon: '⌖' },
    { name: 'Safety Rules', subtitle: '15 Active Checks', path: '/rules', icon: '⚙' },
  ];

  return (
    <nav className="w-16 md:w-52 flex flex-col border-r border-[#161B22] bg-[#07090D] shrink-0 h-full select-none z-30">
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-center md:justify-start md:px-4 gap-3 border-b border-[#161B22] text-[#00F0FF]">
        <div className="relative font-black text-2xl tracking-tighter shrink-0">
          Δ
          <span className="absolute -top-1 -right-2 w-2 h-2 bg-[#39FF14] rounded-full animate-ping" />
        </div>
        <div className="hidden md:flex flex-col leading-tight">
          <span className="text-xs font-mono font-bold text-gray-100 tracking-wider">THREAT HUNTER</span>
          <span className="text-[10px] font-mono text-gray-500">Auto Security</span>
        </div>
      </div>

      {/* Nav Links */}
      <div className="flex-1 flex flex-col py-4 px-2 gap-2">
        {links.map((link) => {
          const isActive = pathname === link.path || (link.path !== '/' && pathname.startsWith(link.path));
          return (
            <Link
              key={link.path}
              href={link.path}
              className={`group flex items-center justify-center md:justify-start gap-3 px-2 md:px-3 py-2.5 border transition-all ${
                isActive
                  ? 'border-[#00F0FF] bg-[#00F0FF]/15 text-[#00F0FF] shadow-[2px_2px_0px_#00F0FF]'
                  : 'border-transparent text-gray-400 hover:text-gray-100 hover:border-[#161B22] hover:bg-[#0D1117]'
              }`}
              title={`${link.name} — ${link.subtitle}`}
            >
              <span className="text-lg font-mono shrink-0">{link.icon}</span>
              <div className="hidden md:flex flex-col min-w-0">
                <span className="text-xs font-bold tracking-wide truncate">{link.name}</span>
                <span className="text-[10px] text-gray-500 truncate">{link.subtitle}</span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Status Footer */}
      <div className="h-14 flex items-center justify-center md:justify-start md:px-4 gap-2 border-t border-[#161B22] text-[10px] font-mono">
        <span className="w-2 h-2 rounded-full bg-[#39FF14] shrink-0" />
        <div className="hidden md:flex flex-col leading-tight">
          <span className="text-[#39FF14] font-bold">SYSTEM READY</span>
          <span className="text-[9px] text-gray-500">Auto-Protection On</span>
        </div>
      </div>
    </nav>
  );
}
