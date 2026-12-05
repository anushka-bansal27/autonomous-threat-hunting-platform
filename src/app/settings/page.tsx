'use client';

import React, { useState } from 'react';

export default function SettingsPage() {
  const [windowMins, setWindowMins] = useState(15);
  const [highThreshold, setHighThreshold] = useState(70);
  const [demoMode, setDemoMode] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <div className="p-6 space-y-6 max-w-3xl mx-auto">
      <div className="border-b border-[#27343B] pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#E8F0F3]">SETTINGS</h1>
        <p className="text-sm text-[#9AA8B5]">
          Configure investigation window, risk thresholds, and demo environment behavior.
        </p>
      </div>

      <div className="border border-[#27343B] bg-[#0D1117] p-5 space-y-4">
        <div>
          <label className="block text-xs font-mono text-[#9AA8B5] mb-1">
            CORRELATION TIME WINDOW (MINUTES): {windowMins}m
          </label>
          <input
            type="range"
            min={5}
            max={60}
            value={windowMins}
            onChange={(e) => setWindowMins(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-[#9AA8B5] mb-1">
            HIGH RISK THRESHOLD (0–100): {highThreshold}
          </label>
          <input
            type="range"
            min={40}
            max={95}
            value={highThreshold}
            onChange={(e) => setHighThreshold(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <label className="flex items-center gap-2 text-xs text-[#E8F0F3] cursor-pointer">
          <input
            type="checkbox"
            checked={demoMode}
            onChange={(e) => setDemoMode(e.target.checked)}
          />
          <span>Enable Demo Environment Fallback (for static GitHub Pages)</span>
        </label>

        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={() => {
              setSaved(true);
              setTimeout(() => setSaved(false), 2500);
            }}
            className="px-4 py-2 text-xs font-mono font-bold border border-[#39F56A] bg-[#39F56A]/15 text-[#39F56A] cursor-pointer"
          >
            SAVE SETTINGS
          </button>
          {saved && <span className="text-xs font-mono text-[#39F56A]">✔ Saved for this session</span>}
        </div>
      </div>
    </div>
  );
}
