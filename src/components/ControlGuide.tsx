import type { GestureName } from '../types/gesture';
import { gestureDescriptions, gestureLabels } from '../utils/gestureControls';

type ControlGuideProps = {
  activeGesture: GestureName;
};

const controls: Array<{ keyName: string; gesture: GestureName }> = [
  { keyName: '1', gesture: 'Open_Palm' },
  { keyName: '2', gesture: 'Closed_Fist' },
  { keyName: '3', gesture: 'Thumb_Up' },
  { keyName: '4', gesture: 'Victory' },
  { keyName: '5', gesture: 'Pointing_Up' }
];

export default function ControlGuide({ activeGesture }: ControlGuideProps) {
  return (
    <section className="mt-5 rounded-[2rem] border border-cyan-300/15 bg-white/[0.045] p-5 shadow-glow backdrop-blur-2xl">
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-white">Keyboard fallback controls</h2>
          <p className="text-sm text-slate-400">Use these keys when camera permission is blocked or unavailable.</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {controls.map((control) => {
          const isActive = activeGesture === control.gesture;
          return (
            <div
              key={control.keyName}
              className={`rounded-2xl border p-4 transition ${
                isActive
                  ? 'border-cyan-300/45 bg-cyan-300/15 shadow-glow'
                  : 'border-white/10 bg-slate-950/35 hover:border-cyan-300/25'
              }`}
            >
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-lg font-black text-cyan-100">
                {control.keyName}
              </div>
              <h3 className="font-bold text-white">{gestureLabels[control.gesture]}</h3>
              <p className="mt-2 text-xs leading-5 text-slate-400">{gestureDescriptions[control.gesture]}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
