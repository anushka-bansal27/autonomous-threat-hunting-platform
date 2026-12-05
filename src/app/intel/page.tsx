'use client';

import React from 'react';
import Link from 'next/link';

const INDICATORS = [
  { value: '185.88.92.1', type: 'IPv4', source: 'Synthetic Demo Feed', category: 'SSH Brute Force', confidence: 'HIGH', related: 'evt-demo-01' },
  { value: '194.26.29.112', type: 'IPv4', source: 'Abuse.ch Feodo Tracker (Reference)', category: 'Botnet C2', confidence: 'HIGH', related: 'evt-demo-05' },
  { value: '45.33.22.1', type: 'IPv4', source: 'Synthetic Demo Feed', category: 'Port Scanner', confidence: 'MEDIUM', related: 'evt-demo-06' },
  { value: 'CVE-2024-3400', type: 'CVE', source: 'CISA KEV Catalog', category: 'Command Injection', confidence: 'VERIFIED', related: 'External Advisory' },
];

export default function ThreatIntelPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="border-b border-[#27343B] pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#E8F0F3]">THREAT INTELLIGENCE</h1>
        <p className="text-sm text-[#9AA8B5]">
          External threat indicators (CISA KEV, Abuse.ch) clearly separated from internal event telemetry.
        </p>
      </div>

      <div className="border border-[#27343B] bg-[#0D1117] overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#27343B] bg-[#111820] font-mono text-[#9AA8B5]">
              <th className="p-3">INDICATOR</th>
              <th className="p-3">TYPE</th>
              <th className="p-3">SOURCE</th>
              <th className="p-3">CATEGORY</th>
              <th className="p-3">CONFIDENCE</th>
              <th className="p-3">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {INDICATORS.map((ind) => (
              <tr key={ind.value} className="border-b border-[#27343B]/60 hover:bg-[#16212A]">
                <td className="p-3 font-mono font-bold text-[#00D9E8]">{ind.value}</td>
                <td className="p-3 font-mono text-[#E8F0F3]">{ind.type}</td>
                <td className="p-3 text-[#9AA8B5]">{ind.source}</td>
                <td className="p-3 text-[#E8F0F3]">{ind.category}</td>
                <td className="p-3 font-mono font-bold text-[#FFB020]">{ind.confidence}</td>
                <td className="p-3">
                  <Link href="/hunt" className="text-[#00D9E8] font-mono hover:underline">
                    Hunt Indicator →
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
