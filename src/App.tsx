import { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, Keyboard, Sparkles } from 'lucide-react';
import CameraPanel from './components/CameraPanel';
import ParticleCanvas from './components/ParticleCanvas';
import HudDisplay from './components/HudDisplay';
import ControlGuide from './components/ControlGuide';
import type { FingerPoint, GestureName, GesturePayload, PortalTheme } from './types/gesture';
import { keyboardGestureMap } from './utils/gestureControls';

function App() {
  const [gesture, setGesture] = useState<GestureName>('None');
  const [confidence, setConfidence] = useState<number | undefined>(undefined);
  const [fingerPoint, setFingerPoint] = useState<FingerPoint>(null);
  const [theme, setTheme] = useState<PortalTheme>('cyan');
  const [victoryPulse, setVictoryPulse] = useState(0);
  const lastGestureRef = useRef<GestureName>('None');
  const lastVictoryAtRef = useRef(0);

  const applyGesture = useCallback((payload: GesturePayload) => {
    const nextGesture = payload.name;
    const now = performance.now();

    setGesture(nextGesture);
    setConfidence(payload.confidence);
    setFingerPoint(payload.point ?? null);

    if (nextGesture === 'Thumb_Up') {
      setTheme('blue');
    }

    if (nextGesture === 'Open_Palm') {
      setTheme((current) => (current === 'blue' ? 'blue' : 'cyan'));
    }

    if (nextGesture === 'Victory' && now - lastVictoryAtRef.current > 1200) {
      setVictoryPulse((value) => value + 1);
      lastVictoryAtRef.current = now;
    }

    lastGestureRef.current = nextGesture;
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const mappedGesture = keyboardGestureMap[event.key];

      if (!mappedGesture) return;

      event.preventDefault();

      const fallbackPoint: FingerPoint =
        mappedGesture === 'Pointing_Up'
          ? { x: 0.5, y: 0.35 }
          : null;

      applyGesture({
        name: mappedGesture,
        confidence: 1,
        point: fallbackPoint,
        source: 'keyboard'
      });
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [applyGesture]);

  return (
    <main className={`min-h-screen overflow-hidden bg-slate-950 text-slate-100 theme-${theme}`}>
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.22),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.18),transparent_28%),linear-gradient(135deg,#020617,#07111f_50%,#020617)]" />
      <div className="fixed inset-0 -z-10 bg-portal-grid bg-[length:44px_44px] opacity-30" />
      <div className="fixed inset-x-0 top-0 -z-10 h-40 bg-cyan-400/10 blur-3xl" />

      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header className="mb-5 flex flex-col gap-4 rounded-3xl border border-cyan-300/15 bg-white/[0.045] p-5 shadow-glow backdrop-blur-2xl md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200">
              <Sparkles size={14} />
              MediaPipe Gesture Recognizer
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
              Gesture Portal
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
              Control a futuristic particle portal using webcam hand gestures. No backend, no paid API, and no secret key required.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm text-slate-300 sm:flex">
            <div className="rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-3">
              <div className="flex items-center gap-2 text-cyan-200">
                <Camera size={16} /> Camera
              </div>
              <p className="mt-1 text-xs text-slate-400">Permission based</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-3">
              <div className="flex items-center gap-2 text-cyan-200">
                <Keyboard size={16} /> Fallback
              </div>
              <p className="mt-1 text-xs text-slate-400">Keys 1 to 5</p>
            </div>
          </div>
        </header>

        <HudDisplay gesture={gesture} confidence={confidence} theme={theme} />

        <section className="mt-5 grid flex-1 grid-cols-1 gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <CameraPanel onGesture={applyGesture} />
          <ParticleCanvas
            gesture={gesture}
            theme={theme}
            fingerPoint={fingerPoint}
            victoryPulse={victoryPulse}
          />
        </section>

        <ControlGuide activeGesture={gesture} />
      </section>
    </main>
  );
}

export default App;
