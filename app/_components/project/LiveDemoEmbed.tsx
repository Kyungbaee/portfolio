"use client";

import { useState } from "react";

interface LiveDemoEmbedProps {
  url: string;
  label: string;
}

export default function LiveDemoEmbed({ url, label }: LiveDemoEmbedProps) {
  const [loaded, setLoaded] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="w-full rounded-xl overflow-hidden border border-emerald-500/30 bg-black/20">
      {/* 헤더 바 */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-emerald-950/40 border-b border-emerald-500/20">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-emerald-300 tracking-wide">LIVE DEMO</span>
          <span className="text-xs text-emerald-300/60 hidden sm:inline">— {label}</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setExpanded(e => !e)}
            className="text-xs text-emerald-400/80 hover:text-emerald-300 transition-colors px-2 py-1 rounded border border-emerald-500/30 hover:border-emerald-400/50"
          >
            {expanded ? "축소" : "크게 보기"}
          </button>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-emerald-400/80 hover:text-emerald-300 transition-colors px-2 py-1 rounded border border-emerald-500/30 hover:border-emerald-400/50 no-underline"
          >
            새 탭으로 열기 ↗
          </a>
        </div>
      </div>

      {/* iframe 영역 */}
      <div className="relative w-full transition-all duration-500" style={{ height: expanded ? "600px" : "380px" }}>
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 z-10 gap-3">
            <div className="w-8 h-8 border-2 border-emerald-400/40 border-t-emerald-400 rounded-full animate-spin" />
            <span className="text-xs text-emerald-300/60">3D 씬 로딩 중...</span>
          </div>
        )}
        <iframe
          src={url}
          className="w-full h-full border-0"
          onLoad={() => setLoaded(true)}
          allow="accelerometer; gyroscope; xr-spatial-tracking"
          title={label}
          sandbox="allow-scripts allow-same-origin allow-pointer-lock"
        />
      </div>

      {/* 하단 힌트 */}
      <div className="px-4 py-2 bg-emerald-950/20 border-t border-emerald-500/10">
        <p className="text-xs text-emerald-300/40 text-center">
          마우스 드래그로 회전 · 스크롤로 줌 · 우클릭 드래그로 이동
        </p>
      </div>
    </div>
  );
}
