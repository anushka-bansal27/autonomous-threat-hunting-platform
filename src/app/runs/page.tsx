'use client';

import React from 'react';
import Link from 'next/link';
import { DEMO_INCIDENTS, DEMO_EVENTS } from '@/lib/demo-data';

const DEMO_RUNS = [
  {
    id: 'RUN-001248',
    triggerEventId: 'evt-demo-03',
    triggerLabel: 'LOGIN_SUCCESS after repeated failures (alex.morgan)',
    incidentId: DEMO_INCIDENTS[0].id,
    status: 'COMPLETED',
    durationMs: 128,
    eventsExamined: DEMO_EVENTS.length,
    entitiesExtracted: 5,
    riskScore: DEMO_INCIDENTS[0].risk_score,
    stages: [
      'Trigger received (RUL-01)',
      'Entities extracted (alex.morgan, 185.88.92.1, CORP-LAP-02)',
      'Related events retrieved (±15m window)',
      'Evidence correlated (5 events)',
      'Risk assessed (94/100)',
      'AI explanation generated',
    ],
  },
];

export default function InvestigationRunsPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="border-b border-[#27343B] pb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#E8F0F3]">INVESTIGATION RUNS</h1>
          <p className="text-sm text-[#9AA8B5]">
            Execution history of autonomous Detect → Hunt → Correlate → Assess → Explain pipelines.
          </p>
        </div>
        <Link
          href="/hunt"
          className="px-3 py-2 text-xs font-mono font-bold border border-[#00D9E8] bg-[#00D9E8]/15 text-[#00D9E8] hover:bg-[#00D9E8]/25"
        >
          + RUN NEW HUNT
        </Link>
      </div>

      <div className="space-y-4">
        {DEMO_RUNS.map((run) => (
          <div key={run.id} className="border border-[#27343B] bg-[#0D1117] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#27343B] pb-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-bold text-[#00D9E8]">{run.id}</span>
                <span className="px-2 py-0.5 text-[11px] font-mono font-bold border border-[#39F56A] bg-[#39F56A]/15 text-[#39F56A]">
                  {run.status}
                </span>
                <span className="font-mono text-xs text-[#9AA8B5]">{run.durationMs} ms</span>
              </div>
              <Link
                href={`/incidents/${run.incidentId}`}
                className="text-xs font-mono text-[#00D9E8] hover:underline"
              >
                Open Incident ({run.incidentId}) →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
              <div>
                <div className="text-[#63717F] font-mono uppercase">Triggering Event</div>
                <div className="text-[#E8F0F3] mt-1">{run.triggerLabel}</div>
              </div>
              <div>
                <div className="text-[#63717F] font-mono uppercase">Events Examined</div>
                <div className="font-mono text-lg font-bold text-[#E8F0F3] mt-1">{run.eventsExamined}</div>
              </div>
              <div>
                <div className="text-[#63717F] font-mono uppercase">Entities Extracted</div>
                <div className="font-mono text-lg font-bold text-[#E8F0F3] mt-1">{run.entitiesExtracted}</div>
              </div>
              <div>
                <div className="text-[#63717F] font-mono uppercase">Assigned Risk Score</div>
                <div className="font-mono text-lg font-bold text-[#FF414B] mt-1">{run.riskScore}/100</div>
              </div>
            </div>

            <div>
              <div className="text-[11px] font-mono uppercase text-[#63717F] mb-2">Pipeline Stages</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {run.stages.map((stage, i) => (
                  <div key={i} className="border border-[#27343B] bg-[#111820] px-3 py-2 text-xs font-mono text-[#E8F0F3] flex items-center gap-2">
                    <span className="text-[#39F56A]">✔</span>
                    <span>{stage}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
