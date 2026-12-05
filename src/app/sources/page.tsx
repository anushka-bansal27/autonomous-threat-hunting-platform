'use client';

import React from 'react';

const SOURCES = [
  { name: 'Synthetic Demo Event Generator', status: 'ACTIVE (DEMO)', records: '7 baseline + 20 seeded', notes: 'Built-in academic demonstration dataset' },
  { name: 'Google Cloud Firestore', status: 'LOCAL / ENV-DEPENDENT', records: 'Live in npm run dev', notes: 'Requires .env.local credentials for server sync' },
  { name: 'CISA KEV Catalog', status: 'SUPPORTED', records: '3 CVEs per sync', notes: 'Fetched via /api/live-threats in Node.js runtime' },
  { name: 'Abuse.ch Feodo Tracker', status: 'SUPPORTED', records: '3 C2 IPs per sync', notes: 'Fetched via /api/live-threats in Node.js runtime' },
];

export default function DataSourcesPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="border-b border-[#27343B] pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#E8F0F3]">DATA SOURCES</h1>
        <p className="text-sm text-[#9AA8B5]">
          Connected telemetry sources, external threat feeds, and actual runtime status.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SOURCES.map((src) => (
          <div key={src.name} className="border border-[#27343B] bg-[#0D1117] p-5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-[#E8F0F3]">{src.name}</span>
              <span className="px-2 py-0.5 text-[10px] font-mono font-bold border border-[#39F56A] bg-[#39F56A]/15 text-[#39F56A]">
                {src.status}
              </span>
            </div>
            <div className="text-xs font-mono text-[#00D9E8]">Records: {src.records}</div>
            <div className="text-xs text-[#9AA8B5]">{src.notes}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
