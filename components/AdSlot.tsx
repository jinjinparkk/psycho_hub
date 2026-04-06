"use client";

import { useEffect, useRef } from "react";

interface AdSlotProps {
  slot: string;
  format?: "auto" | "rectangle" | "horizontal" | "vertical";
  className?: string;
  label?: string;
}

// AdSense 광고 슬롯 래퍼 — 실제 배포 시 data-ad-client / data-ad-slot 입력
export default function AdSlot({
  slot,
  format = "auto",
  className = "",
  label = "광고",
}: AdSlotProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    try {
      // AdSense가 로드된 경우에만 push
      type WinWithAds = Window & { adsbygoogle?: object[] };
      const win = window as WinWithAds;
      if (typeof window !== "undefined" && win.adsbygoogle) {
        (win.adsbygoogle = win.adsbygoogle || []).push({});
        pushed.current = true;
      }
    } catch {
      // AdSense 미로드 시 무시
    }
  }, []);

  // 개발 환경에서는 플레이스홀더 표시
  if (process.env.NODE_ENV === "development") {
    return (
      <div
        className={`flex items-center justify-center bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg text-gray-400 text-xs font-medium ${className}`}
        style={{ minHeight: format === "rectangle" ? 250 : 90 }}
      >
        {label} [{slot}]
      </div>
    );
  }

  return (
    <div ref={adRef} className={className}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
