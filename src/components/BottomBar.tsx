import React from 'react';
import {
  Camera,
  EyeOff,
  Pause,
  Play,
  Sliders,
  Video,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CameraMode, QualityTier, SimulationHUDState } from '../types/simulation';

interface BottomBarProps {
  hud: SimulationHUDState;
  onCameraMode: (mode: CameraMode) => void;
  onTimeScale: (scale: number) => void;
  onTogglePause: () => void;
  onQualityTier: (tier: QualityTier) => void;
  onToggleRecording: () => void;
  onToggleMute: () => void;
  onHideHud: () => void;
}

const CAMERA_MODES: { id: CameraMode; label: string }[] = [
  { id: 'orbital', label: 'Orbital Free' },
  { id: 'chase', label: 'Chase Cam' },
  { id: 'groundZero', label: 'Ground Zero' },
  { id: 'antipode', label: 'Antipode' },
];

const TIME_PRESETS = [0.05, 0.25, 1, 4, 10];

export const BottomBar: React.FC<BottomBarProps> = ({
  hud,
  onCameraMode,
  onTimeScale,
  onTogglePause,
  onQualityTier,
  onToggleRecording,
  onToggleMute,
  onHideHud,
}) => {
  return (
    <footer className="fixed bottom-4 left-1/2 z-20 flex -translate-x-1/2 flex-wrap items-center gap-2.5 rounded-2xl border border-slate-700/50 bg-slate-950/78 px-3.5 py-2 shadow-2xl shadow-black/70 backdrop-blur-xl">
      {/* Camera Modes */}
      <div className="flex items-center gap-1 border-r border-slate-800 pr-2.5">
        <Camera className="mr-1 h-3.5 w-3.5 text-sky-400" />
        {CAMERA_MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => onCameraMode(m.id)}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
              hud.cameraMode === m.id
                ? 'bg-sky-500/25 text-sky-200 ring-1 ring-sky-400/60'
                : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Time Dilation & Playback */}
      <div className="flex items-center gap-2 border-r border-slate-800 pr-2.5">
        <button
          onClick={onTogglePause}
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/80 text-slate-200 transition hover:border-sky-400/60 hover:text-sky-300"
          title={hud.paused ? 'Resume Simulation' : 'Pause Simulation'}
        >
          {hud.paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>

        <div className="flex items-center gap-1.5">
          <input
            type="range"
            min={0.02}
            max={10}
            step={0.01}
            value={hud.timeScale}
            onChange={(e) => onTimeScale(Number(e.target.value))}
            className="tf-slider w-20"
            title="Time Dilation (0.02x - 10x)"
          />
          <span className="w-11 font-mono text-[11px] font-semibold text-amber-300">
            {hud.timeScale < 1 ? hud.timeScale.toFixed(2) : hud.timeScale.toFixed(1)}x
          </span>
        </div>

        <div className="hidden items-center gap-0.5 lg:flex">
          {TIME_PRESETS.map((s) => (
            <button
              key={s}
              onClick={() => onTimeScale(s)}
              className={`rounded px-1.5 py-0.5 font-mono text-[10px] transition ${
                Math.abs(hud.timeScale - s) < 0.02
                  ? 'bg-amber-500/20 text-amber-300'
                  : 'text-slate-500 hover:text-slate-200'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      {/* Hardware Tier */}
      <div className="flex items-center gap-1.5 border-r border-slate-800 pr-2.5">
        <Sliders className="h-3.5 w-3.5 text-slate-400" />
        <select
          value={hud.qualityTier}
          onChange={(e) => onQualityTier(e.target.value as QualityTier)}
          aria-label="Quality Tier"
          className="rounded-lg border border-slate-700/70 bg-slate-900/90 px-2 py-1 text-[11px] font-medium text-slate-200 outline-none focus:border-sky-400"
        >
          <option value="balanced">Balanced</option>
          <option value="high">High</option>
          <option value="ultra">Ultra Cinematic</option>
        </select>
        <span className="font-mono text-[11px] text-emerald-400">{hud.fps} FPS</span>
      </div>

      {/* Video Recorder, Audio & HUD Toggle */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={onToggleRecording}
          title="Deterministic 60 FPS Video Capture (R)"
          className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
            hud.isRecording
              ? 'border-red-500/80 bg-red-500/25 text-red-200 animate-pulse'
              : 'border-slate-700/70 bg-slate-900/80 text-slate-300 hover:border-red-400/60 hover:text-red-300'
          }`}
        >
          <Video className="h-3.5 w-3.5" />
          <span>{hud.isRecording ? `REC ${hud.recordingSeconds.toFixed(1)}s` : 'REC 60FPS'}</span>
        </button>

        <button
          onClick={onToggleMute}
          title={hud.muted ? 'Unmute Procedural Audio' : 'Mute Audio'}
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/80 text-slate-300 transition hover:border-sky-400/60 hover:text-sky-300"
        >
          {hud.muted ? <VolumeX className="h-3.5 w-3.5 text-slate-500" /> : <Volume2 className="h-3.5 w-3.5 text-sky-300" />}
        </button>

        <button
          onClick={onHideHud}
          title="Hide HUD (Press H to toggle)"
          className="flex h-7 items-center gap-1 rounded-lg border border-slate-700/70 bg-slate-900/80 px-2 text-[11px] text-slate-300 transition hover:border-slate-500 hover:text-white"
        >
          <EyeOff className="h-3.5 w-3.5" />
          <span className="font-mono text-[10px]">H</span>
        </button>
      </div>
    </footer>
  );
};
