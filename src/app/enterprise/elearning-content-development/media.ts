// Video demos for /enterprise/elearning-content-development.
// Paste a Google Drive share link (https://drive.google.com/file/d/<id>/view...) or a YouTube link
// into `url`. While `url` is null the page shows a "Demo video coming soon" placeholder in that slot.
// Drive files must be shared as "Anyone with the link can view".

export interface VideoSlot {
  title: string;
  url: string | null;
}

// 60 to 75 second showreel in the hero.
export const showreel: VideoSlot = {
  title: "Ivy enterprise e-learning showreel",
  url: null,
};

// One demo per portfolio capability, in the same order as the portfolio section.
export const capabilityVideos: Record<string, VideoSlot> = {
  "expert-led": { title: "Expert-led real footage video demo", url: null },
  "3d-character": { title: "3D character-based learning demo", url: null },
  "animated-safety": { title: "Animated learning and safety video demo", url: null },
  "ai-3d-explainer": { title: "AI-assisted 3D explainer video demo", url: null },
  scorm: { title: "Interactive SCORM package demo", url: null },
  prepai: { title: "PrepAI digital learning delivery demo", url: null },
};

// Turns a Drive or YouTube share link into an embeddable URL. Returns null for anything else.
export function toEmbedUrl(url: string | null): string | null {
  if (!url) return null;
  const drive = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/);
  if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`;
  const youtube = url.match(/(?:youtube\.com\/(?:watch\?v=|live\/|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}?rel=0`;
  return null;
}
