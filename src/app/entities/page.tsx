'use client';

import React from 'react';
import Link from 'next/link';
import { DEMO_EVENTS } from '@/lib/demo-data';

export default function EntitiesPage() {
  const users = [...new Set(DEMO_EVENTS.map((e) => e.user).filter(Boolean) as string[])];
  const ips = [...new Set(DEMO_EVENTS.flatMap((e) => [e.source_ip, e.destination_ip]).filter(Boolean) as string[])];
  const devices = [...new Set(DEMO_EVENTS.map((e) => e.device).filter(Boolean) as string[])];
  const processes = [...new Set(DEMO_EVENTS.map((e) => e.process).filter(Boolean) as string[])];

  const groups = [
    { title: 'User Accounts', items: users, color: 'text-[#00D9E8]' },
    { title: 'IP Addresses', items: ips, color: 'text-[#FF7139]' },
    { title: 'Devices & Hosts', items: devices, color: 'text-[#39F56A]' },
    { title: 'Processes', items: processes, color: 'text-[#FFB020]' },
  ];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="border-b border-[#27343B] pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#E8F0F3]">ENTITY EXPLORER</h1>
        <p className="text-sm text-[#9AA8B5]">
          Observed users, IPs, devices, and processes extracted from security telemetry.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {groups.map((g) => (
          <div key={g.title} className="border border-[#27343B] bg-[#0D1117] p-4 space-y-3">
            <div className="text-xs font-mono uppercase text-[#9AA8B5] border-b border-[#27343B] pb-2">
              {g.title} ({g.items.length})
            </div>
            <div className="flex flex-wrap gap-2">
              {g.items.map((item) => (
                <Link
                  key={item}
                  href="/hunt"
                  className={`px-2.5 py-1.5 text-xs font-mono border border-[#27343B] bg-[#111820] hover:border-[#00D9E8] ${g.color}`}
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
