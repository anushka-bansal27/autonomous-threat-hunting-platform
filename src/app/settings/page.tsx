'use client';

import React, { useState } from 'react';

export default function SettingsPage() {
  const [windowMins, setWindowMins] = useState('15');
  const [criticalThreshold, setCriticalThreshold] = useState('75');
  const [aiMode, setAiMode] = useState('SIMULATED_DEMO');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem(
        'detective_settings',
        JSON.stringify({ windowMins, criticalThreshold, aiMode })
      );
    } catch {}
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto space-y-6">
      <div className="border-b border-[#27343B] pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#E8F0F3]">SETTINGS</h1>
        <p className="text-xs md:text-sm text-[#9AA8B5] mt-1">
          Configure investigation correlation window, risk thresholds, and AI explanation provider.
        </p>
      </div>

      <form onSubmit={handleSave} className="panel p-5 space-y-4">
        <div>
          <label className="block text-xs font-mono text-[#00D9E8] uppercase mb-1.5">
            Correlation Time Window (± Minutes)
          </label>
          <select
            value={windowMins}
            onChange={(e) => setWindowMins(e.target.value)}
            className="w-full bg-[#111820] border border-[#27343B] px-3 py-2 text-xs font-mono text-[#E8F0F3]"
          >
            <option value="15">± 15 Minutes (Default MVP Window)</option>
            <option value="30">± 30 Minutes</option>
            <option value="60">± 60 Minutes (Deep Hunt)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono text-[#00D9E8] uppercase mb-1.5">
            High / Critical Risk Score Threshold (0–100)
          </label>
          <input
            type="number"
            min={40}
            max={95}
            value={criticalThreshold}
            onChange={(e) => setCriticalThreshold(e.target.value)}
            className="w-full bg-[#111820] border border-[#27343B] px-3 py-2 text-xs font-mono text-[#E8F0F3]"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-[#00D9E8] uppercase mb-1.5">
            AI Explanation Provider
          </label>
          <select
            value={aiMode}
            onChange={(e) => setAiMode(e.target.value)}
            className="w-full bg-[#111820] border border-[#27343B] px-3 py-2 text-xs font-mono text-[#E8F0F3]"
          >
            <option value="SIMULATED_DEMO">Deterministic Demo Provider (No API Key Required)</option>
            <option value="BACKEND_LLM">Backend LLM Provider (Requires Server Env)</option>
          </select>
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            type="submit"
            className="px-4 py-2 bg-[#39F56A] text-[#07090D] font-mono text-xs font-bold cursor-pointer hover:bg-[#00D9E8] transition-colors"
          >
            SAVE PREFERENCES
          </button>
          {saved && (
            <span className="text-xs font-mono text-[#39F56A]">✔ Preferences saved locally.</span>
          )}
        </div>
      </form>
    </div>
  );
}
