import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Film,
  GripHorizontal,
  Pause,
  PictureInPicture2,
  Play,
  Repeat,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { PipViewMode } from '../types/v2Contracts';

export interface PipMediaOverlayProps {
  pipMode: PipViewMode;
  onChangePipMode: (mode: PipViewMode) => void;
  pipCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  isRecording: boolean;
  customVideoName: string | null;
  onCustomVideoLoaded: (name: string | null) => void;
  syncPlaySignal: number;
}

const PIP_TABS: { id: PipViewMode; label: string }[] = [
  { id: 'off', label: 'Off' },
  { id: 'street_pov', label: 'Street POV' },
  { id: 'drone', label: 'Drone Cam' },
  { id: 'custom_video', label: 'Custom Video' },
];

/**
 * Corner-docked, collapsible, and draggable Picture-in-Picture monitor supporting
 * live dual-viewport Street POV / Drone feeds and synced Custom Video Cutaways.
 */
export const PipMediaOverlay: React.FC<PipMediaOverlayProps> = ({
  pipMode,
  onChangePipMode,
  pipCanvasRef,
  isRecording,
  customVideoName,
  onCustomVideoLoaded,
  syncPlaySignal,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [loopVideo, setLoopVideo] = useState(true);
  const [autoSync, setAutoSync] = useState(true);
  const [dragOver, setDragOver] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const dragStartRef = useRef<{
    pointerX: number;
    pointerY: number;
    originX: number;
    originY: number;
  } | null>(null);
  const prevSyncSignalRef = useRef<number>(syncPlaySignal);
  const prevRecordingRef = useRef<boolean>(isRecording);

  // Revoke object URL on unmount
  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
    };
  }, []);

  const loadVideoFile = useCallback(
    (file: File | null | undefined) => {
      if (!file) return;
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
      const nextUrl = URL.createObjectURL(file);
      objectUrlRef.current = nextUrl;
      setVideoUrl(nextUrl);
      setIsPlaying(false);
      onCustomVideoLoaded(file.name);
    },
    [onCustomVideoLoaded]
  );

  const clearVideo = useCallback(() => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    setVideoUrl(null);
    setIsPlaying(false);
    onCustomVideoLoaded(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [onCustomVideoLoaded]);

  // Auto-sync video playback on impact or recording start
  useEffect(() => {
    const syncChanged = syncPlaySignal !== prevSyncSignalRef.current;
    const recordingStarted = isRecording && !prevRecordingRef.current;
    prevSyncSignalRef.current = syncPlaySignal;
    prevRecordingRef.current = isRecording;

    if (!autoSync || pipMode !== 'custom_video' || !videoUrl) return;
    if (!syncChanged && !recordingStarted) return;

    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    void el.play().catch(() => {
      // Browser autoplay policy may block unmuted playback before user gesture
    });
  }, [autoSync, isRecording, pipMode, syncPlaySignal, videoUrl]);

  const handleTogglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const handlePointerDownHeader = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      originX: dragOffset.x,
      originY: dragOffset.y,
    };
  };

  const handlePointerMoveHeader = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    if (!start) return;
    const dx = e.clientX - start.pointerX;
    const dy = e.clientY - start.pointerY;
    setDragOffset({
      x: Math.max(-window.innerWidth + 360, Math.min(0, start.originX + dx)),
      y: Math.max(-window.innerHeight + 240, Math.min(40, start.originY + dy)),
    });
  };

  const handlePointerUpHeader = () => {
    dragStartRef.current = null;
  };

  if (pipMode === 'off') {
    return null;
  }

  return (
    <section
      style={{ transform: `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0)` }}
      className="fixed bottom-20 right-4 z-25 w-[340px] overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-950/85 shadow-2xl shadow-black/80 backdrop-blur-xl"
      aria-label="Picture-in-Picture Media Monitor"
    >
      {/* Draggable Header */}
      <div
        onPointerDown={handlePointerDownHeader}
        onPointerMove={handlePointerMoveHeader}
        onPointerUp={handlePointerUpHeader}
        className="flex cursor-grab items-center justify-between border-b border-slate-800/80 px-3 py-2 active:cursor-grabbing"
      >
        <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-200 uppercase">
          <GripHorizontal className="h-3.5 w-3.5 text-slate-500" />
          <PictureInPicture2 className="h-3.5 w-3.5 text-sky-400" />
          <span>PiP Monitor</span>
          {isRecording && (
            <span className="ml-1 rounded bg-red-500/20 px-1.5 py-0.5 font-mono text-[9px] text-red-300">
              REC
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            title={collapsed ? 'Expand PiP Monitor' : 'Collapse PiP Monitor'}
            className="rounded p-1 text-slate-400 transition hover:bg-slate-800 hover:text-slate-100"
          >
            {collapsed ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => onChangePipMode('off')}
            title="Close PiP Monitor"
            className="rounded p-1 text-slate-400 transition hover:bg-slate-800 hover:text-red-300"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="grid grid-cols-4 gap-1 border-b border-slate-800/70 bg-slate-900/50 p-1.5">
        {PIP_TABS.map((tab) => {
          const active = pipMode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangePipMode(tab.id)}
              className={`rounded-lg px-1.5 py-1 text-[10px] font-semibold transition ${
                active
                  ? 'bg-sky-500/25 text-sky-200 ring-1 ring-sky-400/60'
                  : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Monitor Body */}
      {!collapsed && (
        <div className="p-2.5">
          {(pipMode === 'street_pov' || pipMode === 'drone') && (
            <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-black">
              <canvas
                ref={pipCanvasRef}
                width={320}
                height={180}
                className="block h-[180px] w-full object-cover"
              />
              <div className="pointer-events-none absolute left-2 top-2 flex items-center gap-1.5 rounded-md bg-slate-950/75 px-2 py-0.5 font-mono text-[9px] font-semibold text-sky-300 ring-1 ring-sky-400/30">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{pipMode === 'street_pov' ? 'LIVE STREET POV' : 'LIVE DRONE CAM'}</span>
              </div>
            </div>
          )}

          {pipMode === 'custom_video' && (
            <div className="space-y-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="video/mp4,video/webm,.mp4,.webm"
                className="hidden"
                onChange={(e) => loadVideoFile(e.target.files?.[0])}
              />

              {!videoUrl ? (
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => fileInputRef.current?.click()}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                  }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOver(false);
                    loadVideoFile(e.dataTransfer.files?.[0]);
                  }}
                  className={`flex h-[180px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-4 text-center transition ${
                    dragOver
                      ? 'border-sky-400 bg-sky-500/15 text-sky-200'
                      : 'border-slate-700 bg-slate-900/50 text-slate-300 hover:border-sky-400/60 hover:bg-slate-900/80'
                  }`}
                >
                  <Upload className="mb-2 h-6 w-6 text-sky-400" />
                  <div className="text-[11px] font-semibold">
                    Custom Video Cutaway (.mp4/.webm)
                  </div>
                  <div className="mt-1 text-[10px] text-slate-400">
                    Drag &amp; drop a video clip here or click to browse
                  </div>
                </div>
              ) : (
                <>
                  <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-black">
                    <video
                      ref={videoRef}
                      src={videoUrl}
                      muted={muted}
                      loop={loopVideo}
                      playsInline
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onEnded={() => setIsPlaying(false)}
                      className="block h-[180px] w-full bg-black object-contain"
                    />
                    {customVideoName && (
                      <div className="pointer-events-none absolute left-2 top-2 flex max-w-[240px] items-center gap-1 truncate rounded-md bg-slate-950/80 px-2 py-0.5 font-mono text-[9px] text-slate-200">
                        <Film className="h-3 w-3 shrink-0 text-sky-400" />
                        <span className="truncate">{customVideoName}</span>
                      </div>
                    )}
                  </div>

                  {/* Video Playback & Sync Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px]">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={handleTogglePlay}
                        title={isPlaying ? 'Pause' : 'Play'}
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900 text-slate-200 hover:border-sky-400/60 hover:text-sky-300"
                      >
                        {isPlaying ? (
                          <Pause className="h-3.5 w-3.5" />
                        ) : (
                          <Play className="h-3.5 w-3.5" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setMuted((m) => !m)}
                        title={muted ? 'Unmute Video' : 'Mute Video'}
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900 text-slate-200 hover:border-sky-400/60 hover:text-sky-300"
                      >
                        {muted ? (
                          <VolumeX className="h-3.5 w-3.5 text-slate-400" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5 text-sky-300" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setLoopVideo((l) => !l)}
                        title="Toggle Loop"
                        className={`flex h-7 w-7 items-center justify-center rounded-lg border transition ${
                          loopVideo
                            ? 'border-sky-400/60 bg-sky-500/20 text-sky-200'
                            : 'border-slate-700/70 bg-slate-900 text-slate-400'
                        }`}
                      >
                        <Repeat className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setAutoSync((s) => !s)}
                      className={`rounded-lg border px-2 py-1 font-medium transition ${
                        autoSync
                          ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
                          : 'border-slate-700/70 bg-slate-900 text-slate-400'
                      }`}
                      title="Automatically restart & play when Impact launches or REC starts"
                    >
                      Auto-sync: {autoSync ? 'ON' : 'OFF'}
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        title="Replace Video"
                        className="rounded-lg border border-slate-700/70 bg-slate-900 px-2 py-1 text-slate-300 hover:border-sky-400/60 hover:text-white"
                      >
                        Replace
                      </button>
                      <button
                        type="button"
                        onClick={clearVideo}
                        title="Remove Video"
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900 text-slate-400 hover:border-red-400/60 hover:text-red-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
