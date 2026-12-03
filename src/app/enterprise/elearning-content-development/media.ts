// Video demos and behind-the-scenes media for /enterprise/elearning-content-development.
//
// VIDEOS: paste a Google Drive share link (https://drive.google.com/file/d/<id>/view...) or a YouTube
// link into `url`. Drive files must be shared as "Anyone with the link can view".
//
// PHOTOS: put the image in public/enterprise/elearning/behind-the-scenes/ (JPG or WebP, landscape,
// at least 1200px wide, under 400 KB) and set `src` to its path, e.g.
// "/enterprise/elearning/behind-the-scenes/shoot-plant-floor.jpg". Write `alt` as what the photo shows.
//
// Empty slots (url or src null) are hidden on the live site. In `npm run dev` they show as
// labelled placeholders so you can see where each photo or video goes.

export interface VideoSlot {
  title: string;
  url: string | null;
}

export interface PhotoSlot {
  /** What the photo should show. Used as the placeholder label and as a fallback alt text. */
  label: string;
  src: string | null;
  alt?: string;
}

// 60 to 75 second showreel in the hero. While it is empty the hero shows the first portfolio video.
export const showreel: VideoSlot = {
  title: "Ivy enterprise e-learning showreel",
  url: null,
};

// One demo per portfolio capability, in the same order as the portfolio section.
export const capabilityVideos: Record<string, VideoSlot> = {
  "expert-led": {
    title: "Expert-led real footage video demo",
    url: "https://drive.google.com/file/d/1pYiSJpCWwYBv8dAkbgPcA9xnq4PuigQ5/view?usp=sharing",
  },
  "3d-character": { title: "3D character-based learning demo", url: null },
  "animated-safety": {
    title: "Animated learning and safety video demo",
    url: "https://drive.google.com/file/d/15lS7auaAyLhTVITfbVtbs7Z5qnJlKAnR/view?usp=sharing",
  },
  "ai-3d-explainer": {
    title: "AI-assisted 3D explainer video demo",
    url: "https://drive.google.com/file/d/1JOP2nAbxbNwV0Yh5JO0FtvSE4qaxq4Mi/view?usp=sharing",
  },
  scorm: {
    title: "Interactive SCORM package demo",
    url: "https://drive.google.com/file/d/16cm6GeHgx7NJ1K8IOrZQLaJUNdHUHKY5/view?usp=sharing",
  },
  prepai: { title: "PrepAI digital learning delivery demo", url: null },
};

// Behind the scenes: photos from shoots, studio and review work. The first photo is shown large.
export const behindTheScenesPhotos: PhotoSlot[] = [
  { label: "On-site shoot at a plant or shop floor", src: null },
  { label: "Subject matter expert being filmed", src: null },
  { label: "Script and storyboard review with the client", src: null },
  { label: "3D or animation work in progress", src: null },
  { label: "Voice-over or audio recording", src: null },
  { label: "Quality review before delivery", src: null },
];

// Behind the scenes: short making-of clips (Drive or YouTube links).
export const behindTheScenesVideos: VideoSlot[] = [
  { title: "Making of an expert-led training video", url: null },
  { title: "From storyboard to 3D explainer", url: null },
];

// Turns a Drive or YouTube share link into an embeddable URL. Returns null for anything else.
export function toEmbedUrl(url: string | null): string | null {
  if (!url) return null;
  const drive = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/);
  if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`;
  const youtube = url.match(/(?:youtube\.com\/(?:watch\?v=|live\/|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}?rel=0`;
  return null;
}
