"use client";

import { useEffect, useRef } from "react";

// Short silent clip that plays only while it is on screen, so 9 clips do not all download at once.
// Visitors who prefer reduced motion see the still poster instead.
export default function ProcessClip({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return <video ref={ref} src={src} poster={poster} aria-label={label} muted loop playsInline preload="none" />;
}
