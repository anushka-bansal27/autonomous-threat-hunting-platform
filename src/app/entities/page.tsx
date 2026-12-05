'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { DEMO_EVENTS } from '@/lib/demo-data';
import { Severity } from '@/types';
import { SeverityIndicator } from '@/components/ui/SeverityIndicator';

interface EntitySummary {
  value: string;
  kind: 'USER' | 'IP' | 'DEVICE' | 'PROCESS';
  eventCount: number;
  maxSeverity: Severity;
  lastSeen: Date;
  incidents: string[];
}

export default function EntitiesPage() {
  const [kindFilter, setKindFilter] = useState<'ALL' | 'USER' | 'IP' | 'DEVICE' | 'PROCESS'>('ALL');
  const [search, setSearch] = useState('');

  const entities = useMemo(() => {
    const map = new Map<string, EntitySummary>();
    const rank: Record<Severity, number> = { CRITICAL: 5, HIGH: 4, MEDIUM: 3, LOW: 2, INFO: 1 };

    const add = (kind: EntitySummary['kind'], value: string | undefined, ev: typeof DEMO_EVENTS[number]) => {
      if (!value) return;
      const key = `${kind}:${value}`;
      const existing = map.get(key);
      const ts = new Date(ev.timestamp);
      if (!existing) {
        map.set(key, {
          kind,
          value,
          eventCount: 1,
          maxSeverity: ev.severity,
          lastSeen: ts,
          incidents: ev.incidentId ? [ev.incidentId] : [],
        });
      } else {
        existing.eventCount += 1;
        if (rank[ev.severity] > rank[existing.maxSeverity]) existing.maxSeverity = ev.severity;
        if (ts > existing.lastSeen) existing.lastSeen = ts;
        if (ev.incidentId && !existing.incidents.includes(ev.incidentId)) {
          existing.incidents.push(ev.incidentId);
        }
      }
    };

    DEMO_EVENTS.forEach((ev) => {
      add('USER', ev.user, ev);
      add('IP', ev.source_ip, ev);
      add('IP', ev.destination_ip, ev);
      add('DEVICE', ev.device, ev);
      add('PROCESS', ev.process, ev);
    });

    return Array.from(map.values()).sort((a, b) => b.eventCount - a.eventCount);
  }, []);

  const visible = entities.filter((e) => {
    if (kindFilter !== 'ALL' && e.kind !== kindFilter) return false;
    if (search.trim() && !e.value.toLowerCase().includes(search.trim().toLowerCase())) return false;
    return true;
  });

  return (
    <div className="p-4 md:p-6 max-w-[1600px] mx-auto space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#27343B] pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#E8F0F3]">ENTITY EXPLORER</h1>
          <p className="text-xs md:text-sm text-[#9AA8B5] mt-1">
            Inspect every user, IP address, computer, and program seen in security logs.
          </p>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter by name, IP, or device..."
          className="bg-[#0D1117] border border-[#27343B] px-3 py-2 text-xs font-mono text-[#E8F0F3] w-full md:w-72 focus:border-[#00D9E8] focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {(['ALL', 'USER', 'IP', 'DEVICE', 'PROCESS'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKindFilter(k)}
            className={`px-3 py-1.5 text-xs font-mono border cursor-pointer ${
              kindFilter === k
                ? 'border-[#00D9E8] bg-[#00D9E8]/15 text-[#00D9E8] font-bold'
                : 'border-[#27343B] bg-[#111820] text-[#9AA8B5]'
            }`}
          >
            {k}
          </button>
        ))}
      </div>

      <div className="panel overflow-x-auto">
        <table className="w-full data-table text-xs">
          <thead>
            <tr>
              <th>Entity</th>
              <th>Type</th>
              <th>Events</th>
              <th>Highest Severity</th>
              <th>Linked Incidents</th>
              <th>Last Seen</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((ent) => (
              <tr key={`${ent.kind}-${ent.value}`}>
                <td className="font-mono font-bold text-[#E8F0F3]">{ent.value}</td>
                <td className="font-mono text-[#00D9E8]">{ent.kind}</td>
                <td className="font-mono text-[#E8F0F3]">{ent.eventCount}</td>
                <td>
                  <SeverityIndicator severity={ent.maxSeverity} />
                </td>
                <td className="font-mono">
                  {ent.incidents.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {ent.incidents.map((id) => (
                        <Link
                          key={id}
                          href={`/incidents/${id}`}
                          className="px-1.5 py-0.5 border border-[#FF414B]/50 text-[#FF414B] hover:bg-[#FF414B]/10"
                        >
                          {id}
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <span className="text-[#63717F]">None</span>
                  )}
                </td>
                <td className="font-mono text-[#9AA8B5]">
                  {ent.lastSeen.toLocaleTimeString()}
                </td>
                <td>
                  <Link
                    href={`/hunt?entityType=${ent.kind}&entityValue=${encodeURIComponent(ent.value)}`}
                    className="font-mono text-[#39F56A] hover:underline"
                  >
                    HUNT CLUES →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
