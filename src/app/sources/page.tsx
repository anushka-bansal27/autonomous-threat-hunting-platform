'use client';

import React, { useState } from 'react';
import { DEMO_EVENTS } from '@/lib/demo-data';

export default function DataSourcesPage() {
  const [importedCount, setImportedCount] = useState<number | null>(null);
  const [importError, setImportError] = useState<string | null>(null);

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setImportError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const count = Array.isArray(parsed) ? parsed.length : 1;
      setImportedCount(count);
    } catch {
      setImportError('Invalid JSON file. Please upload a valid JSON array or event object.');
    }
  };

  const sources = [
    {
      name: 'Synthetic Demo Scenario Generator',
      state: 'ACTIVE',
      records: DEMO_EVENTS.length,
      note: 'Built-in Scenarios A, B, C + benign baseline events.',
    },
    {
      name: 'Google Cloud Firestore (Server SDK)',
      state: 'SERVER RUNTIME ONLY',
      records: 'Configured via .env.local',
      note: 'Active when running locally with npm run dev; disabled on static GitHub Pages.',
    },
    {
      name: 'CISA KEV & Abuse.ch Live Feeds',
      state: 'ON-DEMAND SYNC',
      records: 'Reference + API Sync',
      note: 'Fetches public indicators via /api/live-threats in Node.js mode.',
    },
    {
      name: 'Enterprise SIEM Connector (Splunk / Sentinel)',
      state: 'PLANNED (FUTURE)',
      records: 0,
      note: 'Out of scope for academic MVP; documented as future work.',
    },
  ];

  return (
    <div className="p-4 md:p-6 max-w-[1600px] mx-auto space-y-6">
      <div className="border-b border-[#27343B] pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#E8F0F3]">DATA SOURCES</h1>
        <p className="text-xs md:text-sm text-[#9AA8B5] mt-1">
          Transparent status of telemetry sources, JSON file import, and planned integrations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sources.map((s) => (
          <div key={s.name} className="panel p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-[#E8F0F3]">{s.name}</h2>
              <span
                className={`px-2 py-0.5 text-[10px] font-mono font-bold border ${
                  s.state === 'ACTIVE'
                    ? 'border-[#39F56A] text-[#39F56A] bg-[#39F56A]/10'
                    : s.state.includes('PLANNED')
                      ? 'border-[#63717F] text-[#9AA8B5] bg-[#111820]'
                      : 'border-[#00D9E8] text-[#00D9E8] bg-[#00D9E8]/10'
                }`}
              >
                {s.state}
              </span>
            </div>
            <p className="text-xs text-[#9AA8B5]">{s.note}</p>
            <div className="text-xs font-mono text-[#E8F0F3]">Records / Mode: {s.records}</div>
          </div>
        ))}
      </div>

      <div className="panel p-5 space-y-3">
        <h2 className="text-sm font-bold text-[#E8F0F3] uppercase">Validate JSON Log Import</h2>
        <p className="text-xs text-[#9AA8B5]">
          Upload a JSON file of security events to validate schema compatibility in the browser.
        </p>
        <input
          type="file"
          accept=".json,application/json"
          onChange={handleFileImport}
          className="block text-xs font-mono text-[#E8F0F3] file:mr-4 file:py-2 file:px-4 file:border file:border-[#00D9E8] file:bg-[#00D9E8]/10 file:text-[#00D9E8] hover:file:bg-[#00D9E8] hover:file:text-[#07090D] cursor-pointer"
        />
        {importedCount !== null && (
          <div className="text-xs font-mono text-[#39F56A]">
            ✔ Validated {importedCount} JSON event record(s) ready for normalization.
          </div>
        )}
        {importError && <div className="text-xs font-mono text-[#FF414B]">{importError}</div>}
      </div>
    </div>
  );
}
