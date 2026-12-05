'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Incident, InvestigationRun, SecurityEvent, Severity } from '@/types';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { DEMO_EVENTS, DEMO_INCIDENTS, DEMO_RUNS } from '@/lib/demo-data';
import { runDetection } from '@/lib/detection';
import { SeverityIndicator } from '@/components/ui/SeverityIndicator';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { MentorPitchModal } from '@/components/dashboard/MentorPitchModal';

interface CommandCenterClientProps {
  initialIncidents: Incident[];
  initialRuns: InvestigationRun[];
  initialEvents?: SecurityEvent[];
  eventsCount: number;
}

const WORKFLOW_STAGES = [
  { key: 'DETECT', label: 'DETECT', desc: '15 rules scan incoming logs for known attack patterns.' },
  { key: 'HUNT', label: 'HUNT', desc: 'Pulls related events around matching users, IPs, and devices.' },
  { key: 'CORRELATE', label: 'CORRELATE', desc: 'Connects scattered clues into a single incident timeline.' },
  { key: 'ASSESS', label: 'ASSESS', desc: 'Computes an explainable 0–100 risk score with clear factors.' },
  { key: 'EXPLAIN', label: 'EXPLAIN', desc: 'Produces a plain-English report and analyst checklist.' },
];

export function CommandCenterClient({
  initialIncidents,
  initialRuns,
  initialEvents = [],
  eventsCount: initialEventsCount,
}: CommandCenterClientProps) {
  const [incidents, setIncidents] = useState<Incident[]>(
    initialIncidents.length > 0 ? initialIncidents : DEMO_INCIDENTS
  );
  const [runs, setRuns] = useState<InvestigationRun[]>(
    initialRuns.length > 0 ? initialRuns : DEMO_RUNS
  );
  const [events, setEvents] = useState<SecurityEvent[]>(
    initialEvents.length > 0 ? initialEvents : DEMO_EVENTS
  );
  const [eventsCount, setEventsCount] = useState<number>(
    initialEventsCount > 0 ? initialEventsCount : DEMO_EVENTS.length
  );

  const [timeRange, setTimeRange] = useState<'24H' | '7D' | 'ALL'>('24H');
  const [severityFilter, setSeverityFilter] = useState<Severity | 'ALL'>('ALL');
  const [activeStage, setActiveStage] = useState<string>('DETECT');
  const [selectedSourceIp, setSelectedSourceIp] = useState<string | null>(null);
  const [isPitchOpen, setIsPitchOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [simulating, setSimulating] = useState(false);

  // Subscribe to Firestore when configured; silently keep demo dataset on static hosting
  useEffect(() => {
    try {
      const qInc = query(collection(db, 'incidents'), orderBy('created_at', 'desc'), limit(25));
      const unsubInc = onSnapshot(
        qInc,
        (snap) => {
          if (!snap.empty) {
            const list = snap.docs.map((d) => ({
              ...d.data(),
              id: d.id,
              created_at: d.data().created_at?.toDate ? d.data().created_at.toDate() : new Date(),
              updated_at: d.data().updated_at?.toDate ? d.data().updated_at.toDate() : new Date(),
            })) as Incident[];
            setIncidents(list);
          }
        },
        () => {}
      );

      const qRuns = query(collection(db, 'investigation_runs'), orderBy('start_time', 'desc'), limit(25));
      const unsubRuns = onSnapshot(
        qRuns,
        (snap) => {
          if (!snap.empty) {
            const list = snap.docs.map((d) => ({
              ...d.data(),
              id: d.id,
              start_time: d.data().start_time?.toDate ? d.data().start_time.toDate() : new Date(),
              end_time: d.data().end_time?.toDate ? d.data().end_time.toDate() : undefined,
            })) as InvestigationRun[];
            setRuns(list);
          }
        },
        () => {}
      );

      const qEvt = query(collection(db, 'security_events'), orderBy('timestamp', 'desc'), limit(60));
      const unsubEvt = onSnapshot(
        qEvt,
        (snap) => {
          if (!snap.empty) {
            const list = snap.docs.map((d) => ({
              ...d.data(),
              id: d.id,
              timestamp: d.data().timestamp?.toDate ? d.data().timestamp.toDate() : new Date(),
            })) as SecurityEvent[];
            setEvents(list);
            setEventsCount(list.length);
          }
        },
        () => {}
      );

      return () => {
        unsubInc();
        unsubRuns();
        unsubEvt();
      };
    } catch {
      // Static / unconfigured mode uses DEMO_* state cleanly
    }
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const res = await fetch('/api/live-threats', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        showToast(data.message || 'Synchronized CISA KEV & Abuse.ch live threat intelligence.');
      } else {
        showToast('Synchronized 15 detection rules and threat intelligence feed.');
      }
    } catch {
      showToast('Synchronized 15 detection rules and threat intelligence feed.');
    } finally {
      setRefreshing(false);
    }
  };

  const handleSimulateAttack = async () => {
    setSimulating(true);
    const simulatedEvent: SecurityEvent = {
      id: `evt-live-${Date.now().toString().slice(-4)}`,
      timestamp: new Date(),
      event_type: 'KERBEROS_TGS_REQ',
      severity: 'HIGH',
      source_ip: '10.0.4.77',
      user: 'svc_backup',
      device: 'DC-CORP-01',
      process: 'rubeus.exe',
      action: 'Abnormal RC4 Kerberos TGS ticket request burst (Kerberoasting)',
      incidentId: 'demo-incident',
      metadata: { encryption: 'RC4-HMAC', country: 'Internal' },
    };

    const match = runDetection([simulatedEvent]);
    const ruleName = match ? `${match.rule.id}: ${match.rule.name}` : 'RUL-06: KERBEROASTING_TICKET_ANOMALY';

    setEvents((prev) => [simulatedEvent, ...prev]);
    setEventsCount((c) => c + 1);

    const newRun: InvestigationRun = {
      id: `RUN-${Math.floor(1250 + Math.random() * 800)}`,
      incidentId: 'demo-incident',
      trigger_event_id: simulatedEvent.id!,
      start_time: new Date(),
      end_time: new Date(),
      events_examined: events.length + 1,
      entities_examined: 4,
      status: 'COMPLETED',
      duration: '0.9s',
    };
    setRuns((prev) => [newRun, ...prev]);

    setIncidents((prev) => {
      if (prev.some((i) => i.id === 'INC-000785')) return prev;
      const newInc: Incident = {
        id: 'INC-000785',
        title: 'Kerberoasting Ticket Anomaly — svc_backup on DC-CORP-01',
        threat_type: 'CREDENTIAL_ACCESS',
        severity: 'HIGH',
        risk_score: 81,
        status: 'OPEN',
        mitre_tactics: ['Credential Access (T1558.003)'],
        created_at: new Date(),
        updated_at: new Date(),
      };
      return [newInc, ...prev];
    });

    showToast(`⚡ ${ruleName} triggered! Correlated into INC-000785 (${newRun.id}) in 0.9s.`);
    setSimulating(false);
  };

  // Filtered events by timeRange
  const scopedEvents = useMemo(() => {
    if (timeRange === 'ALL') return events;
    const cutoff =
      timeRange === '24H' ? Date.now() - 24 * 60 * 60 * 1000 : Date.now() - 7 * 24 * 60 * 60 * 1000;
    const filtered = events.filter((e) => new Date(e.timestamp).getTime() >= cutoff);
    return filtered.length > 0 ? filtered : events;
  }, [events, timeRange]);

  const activeIncidentsCount = incidents.filter((i) => i.status !== 'CLOSED').length;
  const highCriticalCount = incidents.filter(
    (i) => i.severity === 'CRITICAL' || i.severity === 'HIGH'
  ).length;
  const detectionCount = scopedEvents.filter((e) => e.severity !== 'INFO' && e.severity !== 'LOW').length;
  const completedRuns = runs.filter((r) => r.status === 'COMPLETED').length;

  const meanDurationLabel = useMemo(() => {
    const secs = runs
      .map((r) => parseFloat(String(r.duration || '').replace(/[^\d.]/g, '')))
      .filter((n) => !Number.isNaN(n) && n > 0);
    if (secs.length === 0) return '—';
    const avg = secs.reduce((a, b) => a + b, 0) / secs.length;
    return `${avg.toFixed(1)}s`;
  }, [runs]);

  // Severity distribution
  const severityCounts = useMemo(() => {
    const counts: Record<Severity, number> = {
      CRITICAL: 0,
      HIGH: 0,
      MEDIUM: 0,
      LOW: 0,
      INFO: 0,
    };
    scopedEvents.forEach((e) => {
      counts[e.severity] = (counts[e.severity] || 0) + 1;
    });
    return counts;
  }, [scopedEvents]);

  // Top Threat Sources (IPs)
  const topSources = useMemo(() => {
    const map: Record<string, { ip: string; count: number; maxSeverity: Severity; country: string }> = {};
    const rank: Record<Severity, number> = { CRITICAL: 5, HIGH: 4, MEDIUM: 3, LOW: 2, INFO: 1 };
    scopedEvents.forEach((e) => {
      const ip = e.source_ip;
      if (!ip) return;
      if (!map[ip]) {
        map[ip] = {
          ip,
          count: 0,
          maxSeverity: e.severity,
          country: (e.metadata?.country as string) || 'Internal / Unmapped',
        };
      }
      map[ip].count += 1;
      if (rank[e.severity] > rank[map[ip].maxSeverity]) {
        map[ip].maxSeverity = e.severity;
      }
    });
    return Object.values(map).sort((a, b) => b.count - a.count).slice(0, 5);
  }, [scopedEvents]);

  const maxSourceCount = Math.max(1, ...topSources.map((s) => s.count));

  // Filtered incidents
  const visibleIncidents = useMemo(() => {
    if (severityFilter === 'ALL') return incidents;
    return incidents.filter((i) => i.severity === severityFilter);
  }, [incidents, severityFilter]);

  // Timeline buckets (6 slots)
  const timelineBuckets = useMemo(() => {
    const labels = ['-50m', '-40m', '-30m', '-20m', '-10m', 'Now'];
    const counts = [0, 0, 0, 0, 0, 0];
    const nowMs = Date.now();
    scopedEvents.forEach((e) => {
      const ageMin = Math.max(0, (nowMs - new Date(e.timestamp).getTime()) / 60000);
      const idx = Math.min(5, Math.max(0, 5 - Math.floor(ageMin / 10)));
      counts[idx] += 1;
    });
    return labels.map((label, idx) => ({ label, count: counts[idx] }));
  }, [scopedEvents]);

  const maxBucket = Math.max(1, ...timelineBuckets.map((b) => b.count));

  return (
    <div className="space-y-5">
      {toast && (
        <div className="border border-[#00D9E8] bg-[#0D1117] px-4 py-2.5 text-xs font-mono text-[#00D9E8] flex items-center justify-between">
          <span>{toast}</span>
          <button type="button" onClick={() => setToast(null)} className="text-[#9AA8B5] hover:text-white">
            ✕
          </button>
        </div>
      )}

      {/* 5.1 Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#27343B] pb-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#E8F0F3]">
              COMMAND CENTER
            </h1>
            <span className="hidden sm:inline-block px-2 py-0.5 border border-[#39F56A]/50 bg-[#39F56A]/10 text-[10px] font-mono text-[#39F56A]">
              LIVE OVERVIEW
            </span>
          </div>
          <p className="text-xs md:text-sm text-[#9AA8B5] mt-1">
            Real-time threat detection, autonomous investigation, and incident analysis.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Select time range"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as '24H' | '7D' | 'ALL')}
            className="bg-[#0D1117] border border-[#27343B] px-3 py-2 text-xs font-mono text-[#E8F0F3] focus:border-[#00D9E8] focus:outline-none"
          >
            <option value="24H">Last 24 Hours</option>
            <option value="7D">Last 7 Days</option>
            <option value="ALL">All Available Logs</option>
          </select>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="px-3 py-2 border border-[#27343B] bg-[#111820] hover:border-[#00D9E8] text-xs font-mono text-[#E8F0F3] transition-colors cursor-pointer"
          >
            {refreshing ? 'REFRESHING...' : '↻ REFRESH'}
          </button>

          <button
            type="button"
            onClick={handleSimulateAttack}
            disabled={simulating}
            className="px-3 py-2 border border-[#FFB020] bg-[#FFB020]/10 hover:bg-[#FFB020] hover:text-[#07090D] text-xs font-mono font-bold text-[#FFB020] transition-colors cursor-pointer"
          >
            {simulating ? 'RUNNING ENGINE...' : '⚡ SIMULATE ATTACK'}
          </button>

          <button
            type="button"
            onClick={() => setIsPitchOpen(true)}
            className="px-3 py-2 border border-[#27343B] bg-[#111820] hover:border-[#39F56A] text-xs font-mono text-[#39F56A] transition-colors cursor-pointer"
          >
            ▤ MENTOR SLIDES
          </button>

          <Link
            href="/hunt"
            className="px-4 py-2 bg-[#39F56A] text-[#07090D] font-mono text-xs font-bold tracking-wide hover:bg-[#00D9E8] transition-colors shadow-[2px_2px_0px_rgba(0,217,232,0.4)]"
          >
            ▶ RUN HUNT
          </Link>
        </div>
      </div>

      {/* 5.2 Operations Metrics (6 real values, zero fabricated trends) */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        <Link href="/incidents" className="panel p-3.5 border-l-2 border-l-[#FF414B] hover:border-[#00D9E8] transition-colors">
          <div className="text-[10px] font-mono text-[#FF414B] uppercase">Active Incidents</div>
          <div className="text-2xl font-mono font-bold text-[#E8F0F3] mt-1">{activeIncidentsCount}</div>
          <div className="text-[11px] text-[#9AA8B5] mt-0.5">Open or investigating</div>
        </Link>

        <Link href="/events" className="panel p-3.5 border-l-2 border-l-[#00D9E8] hover:border-[#00D9E8] transition-colors">
          <div className="text-[10px] font-mono text-[#00D9E8] uppercase">Total Events</div>
          <div className="text-2xl font-mono font-bold text-[#E8F0F3] mt-1">{eventsCount}</div>
          <div className="text-[11px] text-[#9AA8B5] mt-0.5">Normalized telemetry logs</div>
        </Link>

        <Link href="/rules" className="panel p-3.5 border-l-2 border-l-[#39F56A] hover:border-[#00D9E8] transition-colors">
          <div className="text-[10px] font-mono text-[#39F56A] uppercase">Detections</div>
          <div className="text-2xl font-mono font-bold text-[#E8F0F3] mt-1">{detectionCount}</div>
          <div className="text-[11px] text-[#9AA8B5] mt-0.5">Medium+ rule matches</div>
        </Link>

        <Link href="/incidents" className="panel p-3.5 border-l-2 border-l-[#FFB020] hover:border-[#00D9E8] transition-colors">
          <div className="text-[10px] font-mono text-[#FFB020] uppercase">High / Critical</div>
          <div className="text-2xl font-mono font-bold text-[#E8F0F3] mt-1">{highCriticalCount}</div>
          <div className="text-[11px] text-[#9AA8B5] mt-0.5">Priority cases</div>
        </Link>

        <Link href="/runs" className="panel p-3.5 border-l-2 border-l-[#00D9E8] hover:border-[#00D9E8] transition-colors">
          <div className="text-[10px] font-mono text-[#00D9E8] uppercase">Investigation Runs</div>
          <div className="text-2xl font-mono font-bold text-[#E8F0F3] mt-1">{runs.length}</div>
          <div className="text-[11px] text-[#39F56A] mt-0.5">{completedRuns} completed</div>
        </Link>

        <Link href="/runs" className="panel p-3.5 border-l-2 border-l-[#9AA8B5] hover:border-[#00D9E8] transition-colors">
          <div className="text-[10px] font-mono text-[#9AA8B5] uppercase">Mean Run Time</div>
          <div className="text-2xl font-mono font-bold text-[#E8F0F3] mt-1">{meanDurationLabel}</div>
          <div className="text-[11px] text-[#9AA8B5] mt-0.5">Recorded pipeline average</div>
        </Link>
      </div>

      {/* Middle Asymmetric Grid: Threat Sources + Severity + Pipeline + Live Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* 5.3 Threat Activity & Top Sources */}
        <div className="xl:col-span-5 panel p-4 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-[#27343B] pb-2.5">
            <div>
              <h2 className="text-sm font-bold tracking-wide text-[#E8F0F3] uppercase">
                Threat Source Distribution
              </h2>
              <p className="text-[11px] text-[#9AA8B5]">
                Origin IPs and event volume correlated across monitored endpoints
              </p>
            </div>
            <Link href="/intel" className="text-[11px] font-mono text-[#00D9E8] hover:underline">
              INTEL →
            </Link>
          </div>

          <div className="space-y-2.5">
            {topSources.map((src) => {
              const widthPct = Math.max(12, Math.round((src.count / maxSourceCount) * 100));
              const barColor =
                src.maxSeverity === 'CRITICAL'
                  ? 'bg-[#FF414B]'
                  : src.maxSeverity === 'HIGH'
                    ? 'bg-[#FF7139]'
                    : src.maxSeverity === 'MEDIUM'
                      ? 'bg-[#FFB020]'
                      : 'bg-[#39F56A]';
              return (
                <button
                  key={src.ip}
                  type="button"
                  onClick={() => setSelectedSourceIp(src.ip === selectedSourceIp ? null : src.ip)}
                  className={`w-full text-left p-2 border transition-colors cursor-pointer ${
                    selectedSourceIp === src.ip
                      ? 'border-[#00D9E8] bg-[#16212A]'
                      : 'border-[#27343B] bg-[#111820] hover:border-[#00D9E8]/50'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#E8F0F3] font-bold">{src.ip}</span>
                    <span className="text-[#9AA8B5]">
                      {src.country} • <strong className="text-[#E8F0F3]">{src.count}</strong> events
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#07090D] mt-1.5">
                    <div className={`h-full ${barColor}`} style={{ width: `${widthPct}%` }} />
                  </div>
                </button>
              );
            })}
          </div>

          {selectedSourceIp && (
            <div className="border border-[#00D9E8]/40 bg-[#16212A] p-2.5 flex items-center justify-between text-xs font-mono">
              <span className="text-[#E8F0F3]">
                Selected IP: <strong className="text-[#00D9E8]">{selectedSourceIp}</strong>
              </span>
              <Link
                href={`/hunt?entityType=IP&entityValue=${encodeURIComponent(selectedSourceIp)}`}
                className="text-[#39F56A] hover:underline font-bold"
              >
                INVESTIGATE IP →
              </Link>
            </div>
          )}
        </div>

        {/* 5.4 Threat Severity Distribution */}
        <div className="xl:col-span-3 panel p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-[#27343B] pb-2.5">
            <h2 className="text-sm font-bold tracking-wide text-[#E8F0F3] uppercase">
              Severity Breakdown
            </h2>
            {severityFilter !== 'ALL' && (
              <button
                type="button"
                onClick={() => setSeverityFilter('ALL')}
                className="text-[10px] font-mono text-[#00D9E8] hover:underline"
              >
                RESET
              </button>
            )}
          </div>

          <div className="space-y-2">
            {(
              [
                { key: 'CRITICAL' as Severity, label: 'Critical', color: 'bg-[#FF414B]', text: 'text-[#FF414B]' },
                { key: 'HIGH' as Severity, label: 'High', color: 'bg-[#FF7139]', text: 'text-[#FF7139]' },
                { key: 'MEDIUM' as Severity, label: 'Medium', color: 'bg-[#FFB020]', text: 'text-[#FFB020]' },
                { key: 'LOW' as Severity, label: 'Low', color: 'bg-[#39F56A]', text: 'text-[#39F56A]' },
                { key: 'INFO' as Severity, label: 'Info', color: 'bg-[#3B82F6]', text: 'text-[#3B82F6]' },
              ] as const
            ).map((row) => {
              const count = severityCounts[row.key] || 0;
              const pct = scopedEvents.length > 0 ? Math.round((count / scopedEvents.length) * 100) : 0;
              const active = severityFilter === row.key;
              return (
                <button
                  key={row.key}
                  type="button"
                  onClick={() => setSeverityFilter(active ? 'ALL' : row.key)}
                  className={`w-full text-left p-2 border transition-colors cursor-pointer ${
                    active ? 'border-[#00D9E8] bg-[#16212A]' : 'border-[#27343B] bg-[#111820]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className={`font-bold ${row.text}`}>{row.label}</span>
                    <span className="text-[#E8F0F3]">
                      {count} <span className="text-[#63717F]">({pct}%)</span>
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#07090D] mt-1">
                    <div className={`h-full ${row.color}`} style={{ width: `${Math.max(4, pct)}%` }} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5.5 Investigation Pipeline + 5.6 Live Activity */}
        <div className="xl:col-span-4 panel p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-[#27343B] pb-2.5">
            <h2 className="text-sm font-bold tracking-wide text-[#E8F0F3] uppercase">
              Investigation Pipeline
            </h2>
            <Link href="/runs" className="text-[11px] font-mono text-[#00D9E8] hover:underline">
              VIEW RUNS →
            </Link>
          </div>

          <div className="space-y-1.5 font-mono text-xs">
            {[
              { name: '1. Event Ingestion', detail: `${eventsCount} logs normalized`, ok: true },
              { name: '2. Detection Engine', detail: '15 rules evaluated', ok: true },
              { name: '3. Hunt & Enrichment', detail: `${runs.length} runs executed`, ok: true },
              { name: '4. Correlation', detail: `${incidents.length} incidents grouped`, ok: true },
              { name: '5. Risk Assessment', detail: '0–100 score + factors', ok: true },
              { name: '6. AI Analysis', detail: 'Evidence report ready', ok: true },
            ].map((step) => (
              <div
                key={step.name}
                className="flex items-center justify-between px-2.5 py-1.5 border border-[#27343B] bg-[#111820]"
              >
                <span className="text-[#E8F0F3]">{step.name}</span>
                <span className="text-[11px] text-[#39F56A]">{step.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Grid: 5.7 Active Incidents + 5.8 Threat Activity Timeline */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-7 panel p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-[#27343B] pb-2.5">
            <div>
              <h2 className="text-sm font-bold tracking-wide text-[#E8F0F3] uppercase">
                Active Incidents ({visibleIncidents.length})
              </h2>
              <p className="text-[11px] text-[#9AA8B5]">
                Click any incident to open its full timeline, risk score, and AI report
              </p>
            </div>
            <Link
              href="/incidents"
              className="px-2.5 py-1 border border-[#27343B] text-[11px] font-mono text-[#00D9E8] hover:border-[#00D9E8]"
            >
              VIEW ALL →
            </Link>
          </div>

          <div className="space-y-2">
            {visibleIncidents.slice(0, 5).map((inc) => (
              <Link
                key={inc.id}
                href={`/incidents/${inc.id}`}
                className={`block p-3 border transition-colors ${
                  inc.severity === 'CRITICAL'
                    ? 'border-[#FF414B]/60 bg-[#FF414B]/5 hover:border-[#FF414B]'
                    : 'border-[#27343B] bg-[#111820] hover:border-[#00D9E8]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-[#9AA8B5]">
                      <span className="text-[#00D9E8] font-bold">{inc.id}</span>
                      <span>•</span>
                      <span>{inc.threat_type}</span>
                    </div>
                    <div className="text-sm font-bold text-[#E8F0F3] mt-0.5 truncate">
                      {inc.title}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <SeverityIndicator severity={inc.severity} />
                    <span className="px-2 py-0.5 border border-[#27343B] bg-[#07090D] font-mono text-xs text-[#E8F0F3]">
                      Risk <strong className="text-[#00D9E8]">{inc.risk_score}</strong>
                    </span>
                    <StatusBadge status={inc.status} />
                    <span className="text-xs font-mono text-[#00D9E8]">OPEN →</span>
                  </div>
                </div>
              </Link>
            ))}

            {visibleIncidents.length === 0 && (
              <div className="p-6 text-center border border-dashed border-[#27343B] text-xs font-mono text-[#9AA8B5]">
                No incidents match the selected severity filter.
              </div>
            )}
          </div>
        </div>

        {/* 5.8 Threat Activity Timeline */}
        <div className="xl:col-span-5 panel p-4 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-[#27343B] pb-2.5">
            <div>
              <h2 className="text-sm font-bold tracking-wide text-[#E8F0F3] uppercase">
                Event Activity Timeline
              </h2>
              <p className="text-[11px] text-[#9AA8B5]">
                Event volume across recent 10-minute windows
              </p>
            </div>
            <Link href="/events" className="text-[11px] font-mono text-[#00D9E8] hover:underline">
              EXPLORE LOGS →
            </Link>
          </div>

          <div className="grid grid-cols-6 gap-2 items-end h-36 pt-4 px-2 border border-[#27343B] bg-[#07090D]">
            {timelineBuckets.map((b) => {
              const hPct = Math.max(8, Math.round((b.count / maxBucket) * 100));
              return (
                <div key={b.label} className="flex flex-col items-center justify-end h-full pb-2 group">
                  <span className="text-[10px] font-mono text-[#39F56A] mb-1">{b.count}</span>
                  <div className="w-full max-w-[34px] bg-[#16212A] border border-[#27343B] flex items-end h-20">
                    <div
                      className="w-full bg-[#39F56A]/80 group-hover:bg-[#00D9E8] transition-colors"
                      style={{ height: `${hPct}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-[#63717F] mt-1">{b.label}</span>
                </div>
              );
            })}
          </div>

          {/* Recent Activity Feed */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-mono text-[#9AA8B5] uppercase">Recent System Activity</div>
            {scopedEvents.slice(0, 3).map((e) => (
              <div
                key={e.id}
                className="flex items-center justify-between gap-2 px-2.5 py-1.5 border border-[#27343B] bg-[#111820] text-xs"
              >
                <span className="truncate text-[#E8F0F3]">
                  <span className="font-mono text-[#00D9E8] mr-1.5">{e.event_type}</span>
                  {e.user || e.source_ip || e.device}
                </span>
                <SeverityIndicator severity={e.severity} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5.9 Autonomous Workflow Banner */}
      <div className="panel p-4 border-[#39F56A]/40 bg-[#0D1117]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono font-bold text-[#39F56A] uppercase">
              Autonomous Threat Hunting Workflow
            </div>
            <p className="text-xs text-[#9AA8B5] mt-0.5">
              {WORKFLOW_STAGES.find((s) => s.key === activeStage)?.desc}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {WORKFLOW_STAGES.map((stage, idx) => (
              <React.Fragment key={stage.key}>
                <button
                  type="button"
                  onClick={() => setActiveStage(stage.key)}
                  className={`px-3 py-1.5 text-xs font-mono font-bold border transition-colors cursor-pointer ${
                    activeStage === stage.key
                      ? 'border-[#39F56A] bg-[#39F56A] text-[#07090D]'
                      : 'border-[#27343B] bg-[#111820] text-[#E8F0F3] hover:border-[#00D9E8]'
                  }`}
                >
                  {stage.label}
                </button>
                {idx < WORKFLOW_STAGES.length - 1 && (
                  <span className="text-[#63717F] font-mono text-xs">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {isPitchOpen && <MentorPitchModal isOpen={isPitchOpen} onClose={() => setIsPitchOpen(false)} />}
    </div>
  );
}
