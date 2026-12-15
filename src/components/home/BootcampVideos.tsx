"use client";

// Homepage section: recordings of Ivy's free live bootcamps.
// Videos come from src/data/bootcamps.ts (the same list /bootcamp shows), so adding a
// recording there updates both pages. Titles and summaries are in the server HTML;
// the YouTube player loads only when a visitor presses play.

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { latestRecordings, categoryStyles, type BootcampRecording } from "@/data/bootcamps";

const embedUrl = (videoId: string) =>
  `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;

export default function BootcampVideos() {
  const [activeId, setActiveId] = useState(latestRecordings[0]?.id);
  const [playing, setPlaying] = useState(false);

  if (latestRecordings.length === 0) return null;
  const active = latestRecordings.find((r) => r.id === activeId) ?? latestRecordings[0];
  const others = latestRecordings.filter((r) => r.id !== active.id);

  const select = (r: BootcampRecording) => {
    setActiveId(r.id);
    setPlaying(true);
  };

  return (
    <section className="bg-white py-12 md:py-16" aria-labelledby="bootcamp-videos-heading">
      <div className="container mx-auto px-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0b5394]">Free live bootcamps</p>
        <h2 id="bootcamp-videos-heading" className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
          Learn AI hands-on with <span className="text-[#1a98cb]">Ivy&apos;s live bootcamps</span>
        </h2>
        <p className="mt-3 max-w-3xl text-base text-gray-600 md:text-lg">
          Practical sessions on AI agents, RAG, Claude, SQL and data engineering. Watch the recordings, then join the next one live.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-[3fr_2fr]">
          {/* Featured video */}
          <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="relative aspect-video bg-gray-900">
              {playing ? (
                <iframe
                  key={active.videoId}
                  src={embedUrl(active.videoId)}
                  title={active.title}
                  className="absolute inset-0 h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  className="group absolute inset-0 h-full w-full"
                  aria-label={`Play: ${active.title}`}
                >
                  <Image
                    src={active.thumbnail}
                    alt={`Video thumbnail: ${active.title}`}
                    fill
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/10 transition group-hover:bg-black/25">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg transition group-hover:scale-110">
                      <Play className="ml-1 text-[#0b5394]" size={28} fill="#0b5394" aria-hidden="true" />
                    </span>
                  </span>
                </button>
              )}
            </div>
            <div className="p-5 md:p-6">
              <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-bold ${categoryStyles[active.category]}`}>
                {active.category}
              </span>
              <h3 className="mt-3 text-xl font-bold leading-snug text-gray-900 md:text-2xl">{active.title}</h3>
              <p className="mt-3 border-t border-gray-100 pt-3 text-sm leading-6 text-gray-600">{active.summary}</p>
            </div>
          </article>

          {/* More recordings: scrolls on desktop */}
          <div className="lg:relative">
            <ul className="space-y-4 lg:absolute lg:inset-0 lg:overflow-y-auto lg:pr-2" aria-label="More bootcamp recordings">
              {others.map((r) => (
                <li key={r.id}>
                  <button
                    type="button"
                    onClick={() => select(r)}
                    className="group flex w-full overflow-hidden rounded-xl border border-gray-200 bg-white text-left shadow-sm transition hover:border-[#1a98cb] hover:shadow-md"
                    aria-label={`Play: ${r.title}`}
                  >
                    <span className="relative aspect-video w-2/5 shrink-0 bg-gray-900">
                      <Image src={r.thumbnail} alt={`Video thumbnail: ${r.title}`} fill sizes="(min-width: 1024px) 16vw, 40vw" className="object-cover" />
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow transition group-hover:scale-110">
                          <Play className="ml-0.5 text-[#0b5394]" size={16} fill="#0b5394" aria-hidden="true" />
                        </span>
                      </span>
                    </span>
                    <span className="flex min-w-0 flex-col justify-center p-3 md:p-4">
                      <span className="line-clamp-2 text-sm font-bold leading-snug text-gray-900 md:text-base">{r.title}</span>
                      <span className="mt-2 text-xs text-gray-500">{r.category}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/bootcamp"
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            style={{ background: "linear-gradient(135deg, #013a81 0%, #01509e 100%)" }}
          >
            Join the next live bootcamp
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link
            href="/bootcamp#recordings"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0b5394] px-6 py-3 font-semibold text-[#0b5394] transition hover:bg-[#0b5394] hover:text-white"
          >
            See all recordings
          </Link>
        </div>
      </div>
    </section>
  );
}
