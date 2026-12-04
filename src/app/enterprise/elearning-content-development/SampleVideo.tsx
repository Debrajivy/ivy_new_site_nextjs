"use client";

import { useState } from "react";
import Image from "next/image";
import { PlayCircle } from "lucide-react";
import styles from "./elearning.module.css";

// Shows a poster with a play button. The Drive or YouTube player loads only after a click,
// so the page does not download any player code or video data until a visitor asks for it.
export default function SampleVideo({ title, embedUrl, poster }: { title: string; embedUrl: string; poster?: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    // YouTube starts on its own after the click; Drive shows its own play button.
    const src = embedUrl.includes("youtube") ? `${embedUrl}&autoplay=1` : embedUrl;
    return (
      <iframe
        src={src}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }

  return (
    <button type="button" className={styles.facade} onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
      {poster && <Image src={poster} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" />}
      <span className={styles.facadePlay}>
        <PlayCircle size={56} strokeWidth={1.3} aria-hidden="true" />
        <span>Play sample</span>
      </span>
    </button>
  );
}
