import { Activity } from 'lucide-react';
import type { GestureName, PortalTheme } from '../types/gesture';
import { gestureDescriptions, gestureLabels } from '../utils/gestureControls';

type HudDisplayProps = {
  gesture: GestureName;
  confidence?: number;
  theme: PortalTheme;
};

export default function HudDisplay({ gesture, confidence, theme }: HudDisplayProps) {
  const percent = confidence === undefined ? '--' : `${Math.round(confidence * 100)}%`;

  return (
    <section className="rounded-[2rem] border border-cyan-300/15 bg-white/[0.055] p-5 shadow-glow backdrop-blur-2xl">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-cyan-200">
            <Activity size={16} /> Gesture HUD
          </div>
          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            {gestureLabels[gesture]}
          </h2>
          <p className="mt-2 text-sm text-slate-300">{gestureDescriptions[gesture]}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:flex">
          <div className="rounded-2xl border border-white/10 bg-slate-950/45 px-5 py-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Confidence</p>
            <p className="mt-1 text-2xl font-black text-cyan-100">{percent}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/45 px-5 py-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Theme</p>
            <p className="mt-1 text-2xl font-black capitalize text-cyan-100">{theme}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
