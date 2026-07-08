"use client";

import { useState, useRef } from "react";

const LIVE_DEMO_URL =
  "https://sikk806.github.io/VanguardDT/?url=https://huggingface.co/datasets/kyungbae/ssafy-3d-splat/resolve/main/ogu.splat";

export default function GaussianSpattingShowcase() {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  return (
    <div className="w-full">
      {/* 섹션 헤더 */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">Live Demo</span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-foreground leading-tight">3D Gaussian Splatting Viewer</h3>
          <p className="text-sm text-foreground/50 mt-1">
            실제 촬영 영상으로 학습한 3D 장면 — 브라우저에서 바로 체험하세요
          </p>
        </div>
        <a
          href={LIVE_DEMO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors no-underline shrink-0"
        >
          새 탭으로 열기 ↗
        </a>
      </div>

      {/* 뷰어 컨테이너 */}
      <div className="relative w-full rounded-2xl overflow-hidden border border-emerald-500/25 bg-black shadow-2xl shadow-emerald-900/20">
        {/* 브라우저 크롬 바 */}
        <div className="flex items-center gap-2 px-4 py-3 bg-zinc-900/80 border-b border-white/5">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
          </div>
          <div className="flex-1 mx-3 bg-white/5 rounded-md px-3 py-1 text-xs text-white/30 font-mono truncate">
            sikk806.github.io/VanguardDT
          </div>
        </div>

        {/* iframe 래퍼 */}
        <div className="relative w-full" style={{ height: "480px" }}>
          {/* 플레이 전 오버레이 */}
          {!isPlaying && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm gap-5">
              {/* 배경 장식 */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-emerald-500/5 blur-3xl" />
                <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-cyan-500/5 blur-3xl" />
              </div>

              <div className="relative flex flex-col items-center gap-4">
                <div className="text-5xl">🌐</div>
                <div className="text-center">
                  <p className="text-white font-semibold text-lg">VanguardDT 3D Viewer</p>
                  <p className="text-white/50 text-sm mt-1">Gaussian Splatting · WebGL</p>
                </div>
                <button
                  onClick={handlePlay}
                  className="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-sm transition-all transform hover:scale-105 shadow-lg shadow-emerald-500/30"
                >
                  <span>▶</span>
                  <span>3D 데모 실행하기</span>
                </button>
                <p className="text-white/25 text-xs mt-1">WebGL 기반 · 약 5~10초 로딩</p>
              </div>
            </div>
          )}

          {/* 로딩 인디케이터 */}
          {isPlaying && !iframeLoaded && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black gap-3">
              <div className="w-10 h-10 border-2 border-emerald-400/30 border-t-emerald-400 rounded-full animate-spin" />
              <span className="text-sm text-emerald-300/60">3D 씬 로딩 중...</span>
            </div>
          )}

          <iframe
            ref={iframeRef}
            src={isPlaying ? LIVE_DEMO_URL : "about:blank"}
            className="w-full h-full border-0"
            onLoad={() => isPlaying && setIframeLoaded(true)}
            allow="accelerometer; gyroscope; xr-spatial-tracking"
            title="VanguardDT 3D Gaussian Splatting Live Demo"
            sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-forms"
          />
        </div>

        {/* 하단 컨트롤 힌트 */}
        <div className="px-4 py-3 bg-zinc-900/60 border-t border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {[
              { icon: "🖱️", text: "드래그: 회전" },
              { icon: "🔍", text: "스크롤: 줌" },
              { icon: "✋", text: "우클릭: 이동" },
            ].map(({ icon, text }) => (
              <span key={text} className="text-xs text-white/30 hidden sm:flex items-center gap-1">
                <span>{icon}</span>
                <span>{text}</span>
              </span>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-emerald-400/70 font-medium">WebGL Splat Viewer</span>
          </div>
        </div>
      </div>

      {/* 기술 태그 */}
      <div className="flex flex-wrap gap-2 mt-4">
        {["3D Gaussian Splatting", "SIGGRAPH 2023", "WebGL", "HuggingFace", "COLMAP", "Python · PyTorch"].map(tag => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 rounded-full bg-foreground/5 text-foreground/40 border border-foreground/10"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
