'use client';

import React from 'react';
import Link from 'next/link';
import { DEMO_EVENTS, DEMO_INCIDENTS, DEMO_RUNS, DEMO_AI_ANALYSES } from '@/lib/demo-data';

function downloadFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ReportsPage() {
  const exportIncidentsJson = () => {
    downloadFile(
      'detective-incidents-report.json',
      JSON.stringify({ incidents: DEMO_INCIDENTS, aiAnalyses: DEMO_AI_ANALYSES }, null, 2),
      'application/json'
    );
  };

  const exportEventsCsv = () => {
    const header = 'id,timestamp,event_type,severity,user,source_ip,destination_ip,device,process,action\n';
    const rows = DEMO_EVENTS.map((e) =>
      [
        e.id,
        new Date(e.timestamp).toISOString(),
        e.event_type,
        e.severity,
        e.user || '',
        e.source_ip || '',
        e.destination_ip || '',
        e.device || '',
        e.process || '',
        `"${(e.action || '').replace(/"/g, '""')}"`,
      ].join(',')
    ).join('\n');
    downloadFile('detective-events-evidence.csv', header + rows, 'text/csv');
  };

  const exportRunsJson = () => {
    downloadFile('detective-investigation-runs.json', JSON.stringify(DEMO_RUNS, null, 2), 'application/json');
  };

  return (
    <div className="p-4 md:p-6 max-w-[1600px] mx-auto space-y-6">
      <div className="border-b border-[#27343B] pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#E8F0F3]">REPORTS &amp; EXPORTS</h1>
        <p className="text-xs md:text-sm text-[#9AA8B5] mt-1">
          Download plain-English incident reports, CSV event evidence, and investigation run audits.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="panel p-5 space-y-3 flex flex-col justify-between">
          <div>
            <div className="text-xs font-mono text-[#00D9E8] uppercase">Incident Investigation Report</div>
            <h2 className="text-base font-bold text-[#E8F0F3] mt-1">All Incidents + AI Explanations (JSON)</h2>
            <p className="text-xs text-[#9AA8B5] mt-1">
              Includes risk breakdowns, affected entities, correlated event IDs, and simulated AI findings.
            </p>
          </div>
          <button
            type="button"
            onClick={exportIncidentsJson}
            className="w-full py-2 border border-[#00D9E8] text-[#00D9E8] hover:bg-[#00D9E8] hover:text-[#07090D] font-mono text-xs font-bold cursor-pointer transition-colors"
          >
            ↓ DOWNLOAD INCIDENTS JSON
          </button>
        </div>

        <div className="panel p-5 space-y-3 flex flex-col justify-between">
          <div>
            <div className="text-xs font-mono text-[#39F56A] uppercase">Event Evidence Table</div>
            <h2 className="text-base font-bold text-[#E8F0F3] mt-1">Normalized Security Logs (CSV)</h2>
            <p className="text-xs text-[#9AA8B5] mt-1">
              Spreadsheet-ready CSV export of all {DEMO_EVENTS.length} demo events with timestamps, users, and IPs.
            </p>
          </div>
          <button
            type="button"
            onClick={exportEventsCsv}
            className="w-full py-2 border border-[#39F56A] text-[#39F56A] hover:bg-[#39F56A] hover:text-[#07090D] font-mono text-xs font-bold cursor-pointer transition-colors"
          >
            ↓ DOWNLOAD EVENTS CSV
          </button>
        </div>

        <div className="panel p-5 space-y-3 flex flex-col justify-between">
          <div>
            <div className="text-xs font-mono text-[#FFB020] uppercase">Investigation Audit</div>
            <h2 className="text-base font-bold text-[#E8F0F3] mt-1">Investigation Run Summary (JSON)</h2>
            <p className="text-xs text-[#9AA8B5] mt-1">
              Execution records for all {DEMO_RUNS.length} autonomous investigation runs and durations.
            </p>
          </div>
          <button
            type="button"
            onClick={exportRunsJson}
            className="w-full py-2 border border-[#FFB020] text-[#FFB020] hover:bg-[#FFB020] hover:text-[#07090D] font-mono text-xs font-bold cursor-pointer transition-colors"
          >
            ↓ DOWNLOAD RUNS JSON
          </button>
        </div>
      </div>

      <div className="panel p-5 space-y-3">
        <h2 className="text-sm font-bold text-[#E8F0F3] uppercase">Printable Incident Briefings</h2>
        <div className="space-y-2">
          {DEMO_INCIDENTS.map((inc) => (
            <div
              key={inc.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 border border-[#27343B] bg-[#111820]"
            >
              <div>
                <div className="text-xs font-mono text-[#00D9E8]">{inc.id} • Risk {inc.risk_score}/100</div>
                <div className="text-sm font-bold text-[#E8F0F3]">{inc.title}</div>
              </div>
              <Link
                href={`/incidents/${inc.id}`}
                className="px-3 py-1.5 border border-[#00D9E8] text-xs font-mono text-[#00D9E8] hover:bg-[#00D9E8] hover:text-[#07090D] transition-colors text-center"
              >
                OPEN &amp; EXPORT PDF →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
