'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DEMO_RUNS, DEMO_INCIDENTS } from '@/lib/demo-data';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { InvestigationRun } from '@/types';

const STAGES = [
  '1. Trigger received',
  '2. Entities extracted',
  '3. Related events retrieved',
  '4. Evidence correlated',
  '5. Incident assessed',
  '6. AI explanation generated',
];

export default function InvestigationRunsPage() {
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'COMPLETED' | 'RUNNING' | 'FAILED'>('ALL');
  const [selectedRun, setSelectedRun] = useState<InvestigationRun | null>(DEMO_RUNS[0]);

  const filtered = DEMO_RUNS.filter((r) => statusFilter === 'ALL' || r.status === statusFilter);

  return (
    <div className="p-4 md:p-6 max-w-[1600px] mx-auto space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#27343B] pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#E8F0F3]">INVESTIGATION RUNS</h1>
          <p className="text-xs md:text-sm text-[#9AA8B5] mt-1">
            Step-by-step execution history showing how each alert was automatically investigated.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {(['ALL', 'COMPLETED', 'RUNNING', 'FAILED'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 text-xs font-mono border cursor-pointer ${
                statusFilter === s
                  ? 'border-[#00D9E8] bg-[#00D9E8]/15 text-[#00D9E8] font-bold'
                  : 'border-[#27343B] bg-[#111820] text-[#9AA8B5] hover:text-[#E8F0F3]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-7 panel overflow-x-auto">
          <table className="w-full data-table text-xs">
            <thead>
              <tr>
                <th>Run ID</th>
                <th>Trigger Event</th>
                <th>Incident</th>
                <th>Examined</th>
                <th>Duration</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((run) => {
                const inc = DEMO_INCIDENTS.find((i) => i.id === run.incidentId);
                const isSelected = selectedRun?.id === run.id;
                return (
                  <tr
                    key={run.id}
                    onClick={() => setSelectedRun(run)}
                    className={`cursor-pointer ${isSelected ? 'bg-[#16212A]' : ''}`}
                  >
                    <td className="font-mono font-bold text-[#00D9E8]">{run.id}</td>
                    <td className="font-mono text-[#9AA8B5]">{run.trigger_event_id}</td>
                    <td>
                      <Link
                        href={`/incidents/${run.incidentId}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-[#E8F0F3] hover:text-[#00D9E8] underline-offset-2 hover:underline"
                      >
                        {inc?.title || run.incidentId}
                      </Link>
                    </td>
                    <td className="font-mono text-[#E8F0F3]">
                      {run.events_examined} events / {run.entities_examined} entities
                    </td>
                    <td className="font-mono text-[#39F56A]">{run.duration || '—'}</td>
                    <td>
                      <StatusBadge status={run.status} />
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-8 font-mono text-[#9AA8B5]">
                    No investigation runs match this status filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="xl:col-span-5 panel p-4 space-y-4">
          <div className="flex items-center justify-between border-b border-[#27343B] pb-2.5">
            <div>
              <h2 className="text-sm font-bold text-[#E8F0F3] uppercase">
                Run Stage Breakdown {selectedRun ? `(${selectedRun.id})` : ''}
              </h2>
              <p className="text-[11px] text-[#9AA8B5]">
                Every stage recorded during the automated investigation
              </p>
            </div>
            {selectedRun && (
              <Link
                href={`/incidents/${selectedRun.incidentId}`}
                className="text-xs font-mono text-[#00D9E8] hover:underline"
              >
                OPEN INCIDENT →
              </Link>
            )}
          </div>

          {selectedRun ? (
            <div className="space-y-2">
              {STAGES.map((stage) => (
                <div
                  key={stage}
                  className="flex items-center justify-between px-3 py-2 border border-[#27343B] bg-[#111820] text-xs font-mono"
                >
                  <span className="text-[#E8F0F3]">{stage}</span>
                  <span className="text-[#39F56A] font-bold">
                    {selectedRun.status === 'FAILED' ? 'STOPPED' : 'DONE'}
                  </span>
                </div>
              ))}
              <div className="p-3 border border-[#27343B] bg-[#07090D] text-xs font-mono text-[#9AA8B5] space-y-1">
                <div>Started: {new Date(selectedRun.start_time).toLocaleString()}</div>
                <div>Events Examined: {selectedRun.events_examined}</div>
                <div>Entities Examined: {selectedRun.entities_examined}</div>
                <div>Total Duration: {selectedRun.duration || '—'}</div>
              </div>
            </div>
          ) : (
            <div className="text-xs font-mono text-[#9AA8B5]">Select a run to inspect its stages.</div>
          )}
        </div>
      </div>
    </div>
  );
}
