'use client';

import React from 'react';
import Link from 'next/link';
import { DEMO_INCIDENTS, DEMO_EVENTS } from '@/lib/demo-data';

export default function ReportsPage() {
  const downloadJson = (filename: string, data: unknown) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="border-b border-[#27343B] pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#E8F0F3]">REPORTS & EXPORTS</h1>
        <p className="text-sm text-[#9AA8B5]">
          Export incident dossiers, correlated timelines, and raw event evidence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border border-[#27343B] bg-[#0D1117] p-5 space-y-3">
          <div className="text-sm font-bold text-[#E8F0F3]">Incident Investigation Report</div>
          <p className="text-xs text-[#9AA8B5]">
            Open the full forensic dossier for the main account-compromise case and print/save as PDF.
          </p>
          <Link
            href={`/incidents/${DEMO_INCIDENTS[0].id}`}
            className="inline-block px-3 py-2 text-xs font-mono font-bold border border-[#00D9E8] bg-[#00D9E8]/15 text-[#00D9E8]"
          >
            OPEN DOSSIER & PRINT PDF →
          </Link>
        </div>

        <div className="border border-[#27343B] bg-[#0D1117] p-5 space-y-3">
          <div className="text-sm font-bold text-[#E8F0F3]">Incidents Summary (JSON)</div>
          <p className="text-xs text-[#9AA8B5]">
            Download structured incident records including risk scores and affected entities.
          </p>
          <button
            onClick={() => downloadJson('incidents-report.json', DEMO_INCIDENTS)}
            className="px-3 py-2 text-xs font-mono font-bold border border-[#39F56A] bg-[#39F56A]/15 text-[#39F56A] cursor-pointer"
          >
            DOWNLOAD JSON
          </button>
        </div>

        <div className="border border-[#27343B] bg-[#0D1117] p-5 space-y-3">
          <div className="text-sm font-bold text-[#E8F0F3]">Event Evidence (JSON)</div>
          <p className="text-xs text-[#9AA8B5]">
            Download normalized security events used for correlation and rule evaluation.
          </p>
          <button
            onClick={() => downloadJson('events-evidence.json', DEMO_EVENTS)}
            className="px-3 py-2 text-xs font-mono font-bold border border-[#00D9E8] bg-[#00D9E8]/15 text-[#00D9E8] cursor-pointer"
          >
            DOWNLOAD JSON
          </button>
        </div>
      </div>
    </div>
  );
}
