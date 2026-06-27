import { useEffect, useRef, useState } from 'react';
import { Camera, ShieldCheck, TriangleAlert } from 'lucide-react';
import { FilesetResolver, GestureRecognizer } from '@mediapipe/tasks-vision';
import type { GestureName, GesturePayload } from '../types/gesture';

type CameraPanelProps = {
  onGesture: (payload: GesturePayload) => void;
};

const MODEL_URL = 'https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task';
const WASM_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/wasm';

function toKnownGesture(value: string): GestureName {
  const allowed: GestureName[] = ['Open_Palm', 'Closed_Fist', 'Thumb_Up', 'Victory', 'Pointing_Up'];
  return allowed.includes(value as GestureName) ? (value as GestureName) : 'None';
}

export default function CameraPanel({ onGesture }: CameraPanelProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recognizerRef = useRef<GestureRecognizer | null>(null);
  const frameRef = useRef<number | null>(null);
  const lastVideoTimeRef = useRef(-1);

  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [cameraReady, setCameraReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function startCameraAndRecognizer() {
      if (!started) return;

      try {
        setLoading(true);
        setError('');
        setCameraReady(false);

        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error('Your browser does not support webcam access. Use the keyboard fallback controls.');
        }

        const vision = await FilesetResolver.forVisionTasks(WASM_URL);
        const recognizer = await GestureRecognizer.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: MODEL_URL,
            delegate: 'GPU'
          },
          runningMode: 'VIDEO',
          numHands: 1
        });

        if (cancelled) {
          recognizer.close();
          return;
        }

        recognizerRef.current = recognizer;

        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            facingMode: 'user'
          },
          audio: false
        });

        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;

        const video = videoRef.current;
        if (!video) return;

        video.srcObject = stream;
        await video.play();

        setCameraReady(true);
        setLoading(false);

        const detect = () => {
          const currentVideo = videoRef.current;
          const currentRecognizer = recognizerRef.current;

          if (!currentVideo || !currentRecognizer || currentVideo.readyState < 2) {
            frameRef.current = requestAnimationFrame(detect);
            return;
          }

          if (currentVideo.currentTime !== lastVideoTimeRef.current) {
            lastVideoTimeRef.current = currentVideo.currentTime;
            const result = currentRecognizer.recognizeForVideo(currentVideo, performance.now());
            const topGesture = result.gestures?.[0]?.[0];
            const indexTip = result.landmarks?.[0]?.[8];

            if (topGesture) {
              const gestureName = toKnownGesture(topGesture.categoryName);
              onGesture({
                name: gestureName,
                confidence: topGesture.score,
                point: gestureName === 'Pointing_Up' && indexTip
                  ? { x: 1 - indexTip.x, y: indexTip.y }
                  : null,
                source: 'camera'
              });
            } else {
              onGesture({ name: 'None', confidence: undefined, point: null, source: 'camera' });
            }
          }

          frameRef.current = requestAnimationFrame(detect);
        };

        detect();
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Camera permission or MediaPipe setup failed.';
        setError(message);
        setLoading(false);
        setCameraReady(false);
        setStarted(false);
      }
    }

    startCameraAndRecognizer();

    return () => {
      cancelled = true;

      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }

      recognizerRef.current?.close();
      recognizerRef.current = null;

      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, [started, onGesture]);

  return (
    <article className="relative min-h-[430px] overflow-hidden rounded-[2rem] border border-cyan-300/15 bg-white/[0.055] p-4 shadow-glow backdrop-blur-2xl lg:min-h-[620px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.18),transparent_32%)]" />

      <div className="relative z-10 mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Camera Input</h2>
          <p className="mt-1 text-sm text-slate-400">Webcam preview and live hand gesture detection.</p>
        </div>
        <div className="rounded-full border border-cyan-300/20 bg-cyan-300/10 p-3 text-cyan-200">
          <Camera size={22} />
        </div>
      </div>

      <div className="relative z-10 flex h-[calc(100%-5rem)] min-h-[340px] items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70">
        <video
          ref={videoRef}
          className={`h-full w-full scale-x-[-1] object-cover transition-opacity duration-500 ${started ? 'opacity-100' : 'opacity-20'}`}
          muted
          playsInline
          autoPlay
        />

        {!started && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 px-6 text-center backdrop-blur-sm">
            <div className="mb-5 rounded-full border border-cyan-300/20 bg-cyan-300/10 p-5 text-cyan-200 shadow-glow">
              <ShieldCheck size={36} />
            </div>
            <h3 className="text-2xl font-black text-white">Camera permission required</h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
              Click the button below and allow camera permission. The app runs fully in your browser.
            </p>
            <button
              onClick={() => setStarted(true)}
              className="mt-6 rounded-full bg-cyan-300 px-7 py-3 text-sm font-black uppercase tracking-[0.2em] text-slate-950 shadow-glow-strong transition hover:scale-[1.02] hover:bg-white"
            >
              Start Camera
            </button>
          </div>
        )}

        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/85 text-center backdrop-blur-md">
            <div className="h-14 w-14 animate-spin rounded-full border-2 border-cyan-300/20 border-t-cyan-300" />
            <p className="mt-4 text-sm font-semibold text-cyan-100">Loading MediaPipe model and camera...</p>
          </div>
        )}

        {error && (
          <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-100 backdrop-blur-xl">
            <div className="mb-1 flex items-center gap-2 font-bold">
              <TriangleAlert size={16} /> Camera unavailable
            </div>
            <p>{error}</p>
          </div>
        )}

        {cameraReady && (
          <div className="absolute left-4 top-4 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">
            Live
          </div>
        )}
      </div>
    </article>
  );
}
