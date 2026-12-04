// Video demos and behind-the-scenes media for /enterprise/elearning-content-development.
//
// VIDEOS: paste a Google Drive share link (https://drive.google.com/file/d/<id>/view...) or a YouTube
// link into `url`. Drive files must be shared as "Anyone with the link can view".
// A short clip can also be self-hosted: put the .mp4 (under about 3 MB) in public/ and set `url` to its
// path. Self-hosted clips are click-to-play with controls; nothing downloads until play is pressed.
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
  /** Still image shown before a self-hosted .mp4 starts playing. */
  poster?: string;
}

export interface PhotoSlot {
  /** What the photo should show. Used as the placeholder label and as a fallback alt text. */
  label: string;
  src: string | null;
  alt?: string;
  /** CSS object-position, to keep people in frame when a portrait photo is cropped. */
  focus?: string;
}

const BTS = "/enterprise/elearning/behind-the-scenes";

// Hero background: a real shoot photo behind the headline, under a Deep Blue overlay.
export const heroBackground = {
  src: `${BTS}/hero-plant-floor-shoot.webp`,
  alt: "Ivy crew filming a training video on a steel plant shop floor",
};

// Hero video. Self-hosted so it never hits Drive's playback limit. It does not autoplay or preload:
// visitors see the poster and nothing downloads until they press play.
// It is the first 2 minutes 5 seconds of the 26-minute Drive original
// 1fASJN-kpUvTcWAXdkWti6UaPeK2VvXFK (STP 1, pickling and acid water rinse), 720p, about 10 MB.
// If set to null, the hero shows the first portfolio video instead.
export const showreel: VideoSlot = {
  title: "Expert-led training video: pickling and acid water rinse",
  url: "/enterprise/elearning/expert-led-pickling-720p.mp4",
  poster: "/enterprise/elearning/expert-led-pickling-poster.webp",
};

// One demo per portfolio capability, in the same order as the portfolio section.
// Each shows its poster (a frame from the video, WebP, in public/enterprise/elearning/samples/) with a
// play button; the Drive or YouTube player loads only when a visitor clicks.
const SAMPLES = "/enterprise/elearning/samples";
export const capabilityVideos: Record<string, VideoSlot> = {
  "expert-led": {
    title: "Expert-led real footage video demo",
    url: "https://drive.google.com/file/d/1pYiSJpCWwYBv8dAkbgPcA9xnq4PuigQ5/view?usp=sharing",
    poster: `${SAMPLES}/expert-led-poster.webp`,
  },
  "3d-character": {
    title: "3D character-based learning demo",
    url: "https://drive.google.com/file/d/1z6T9aphmZOMkqnDIhXybAKel-dG0mCAE/view?usp=sharing",
    poster: `${SAMPLES}/3d-character-poster.webp`,
  },
  "animated-safety": {
    title: "Animated learning and safety video demo",
    url: "https://drive.google.com/file/d/15lS7auaAyLhTVITfbVtbs7Z5qnJlKAnR/view?usp=sharing",
    poster: `${SAMPLES}/animated-safety-poster.webp`,
  },
  "ai-3d-explainer": {
    title: "AI-assisted 3D explainer video demo",
    url: "https://drive.google.com/file/d/1JOP2nAbxbNwV0Yh5JO0FtvSE4qaxq4Mi/view?usp=sharing",
    poster: `${SAMPLES}/ai-3d-explainer-poster.webp`,
  },
  scorm: {
    title: "Interactive SCORM package demo",
    url: "https://drive.google.com/file/d/16cm6GeHgx7NJ1K8IOrZQLaJUNdHUHKY5/view?usp=sharing",
    poster: `${SAMPLES}/scorm-poster.webp`,
  },
  prepai: { title: "PrepAI digital learning delivery demo", url: null },
};

// Behind the scenes: photos from shoots, studio and review work. The first photo is shown large.
// Six photos fill the 3-column grid exactly (one large + five small).
export const behindTheScenesPhotos: PhotoSlot[] = [
  {
    label: "Camera set up for an on-site shoot",
    src: `${BTS}/camera-setup-plant.webp`,
    alt: "Ivy camera operator filming plant machinery on a tripod",
  },
  {
    label: "Site recce with the client team",
    src: `${BTS}/site-recce-with-client.webp`,
    alt: "Ivy crew and client team planning shots at a plant site",
  },
  {
    label: "Walkthrough with plant experts",
    src: `${BTS}/sme-walkthrough-plant.webp`,
    alt: "Plant subject matter experts explaining a process to the Ivy team",
    focus: "center 80%",
  },
  {
    label: "Filming from the catwalk",
    src: `${BTS}/filming-on-catwalk.webp`,
    alt: "Ivy team filming from a catwalk inside a plant",
    focus: "center 40%",
  },
  {
    label: "Filming at the raw material yard",
    src: `${BTS}/filming-raw-material-yard.webp`,
    alt: "Ivy team filming beside an excavator at a raw material yard",
    focus: "center 40%",
  },
  {
    label: "Tripod shoot on the shop floor",
    src: `${BTS}/tripod-shoot-shop-floor.webp`,
    alt: "Ivy crew filming shop floor work from a raised platform",
    focus: "center 55%",
  },
];

// Two wide photos with captions, shown side by side under the gallery.
export const behindTheScenesWide: PhotoSlot[] = [
  {
    label: "On location: filming inside a plant",
    src: `${BTS}/catwalk-camera-crew.webp`,
    alt: "Ivy camera operator filming plant equipment from a catwalk with a client engineer",
  },
  {
    label: "Setting up an outdoor shot at the raw material yard",
    src: `${BTS}/outdoor-tripod-setup.webp`,
    alt: "Ivy crew setting up a tripod shot on a raw material heap outside a plant",
  },
];

// During the shoot: short clips filmed by our crew on client sites, shown in their own section.
// They do not autoplay or preload: nothing downloads until a visitor presses play. They play with sound;
// visitors can mute or change the volume from the player controls.
// Each is 12 seconds or less, 480p, with sound, under about 1.4 MB. Files are in public/enterprise/elearning/process/.
// To add one: put <name>.mp4 and a <name>.webp still in that folder and add a line here.
const PROCESS = "/enterprise/elearning/process";
export interface ProcessClipSlot {
  caption: string;
  name: string;
}
export const processClips: ProcessClipSlot[] = [
  { caption: "A supervisor briefing the shop-floor crew", name: "crew-safety-briefing" },
  { caption: "Workers preparing a ladle on the melt shop floor", name: "ladle-preparation" },
  { caption: "A worker in heat-protective gear tending a red-hot ladle", name: "ladle-preheating" },
  { caption: "Molten metal being tapped as a worker gives hand signals", name: "furnace-tapping" },
  { caption: "Molten metal flowing into sand moulds on the casting floor", name: "pouring-into-moulds" },
  { caption: "A red-hot bar passing through the rolling mill", name: "rolling-mill" },
  { caption: "Dye penetrant inspection: wiping excess dye off a casting", name: "surface-inspection" },
  { caption: "Grinding a casting to finish its surface", name: "grinding-and-finishing" },
  { caption: "An engineer demonstrating a FARO portable measuring arm", name: "measurement-demo" },
];
export const processClipSrc = (name: string) => ({ src: `${PROCESS}/${name}.mp4`, poster: `${PROCESS}/${name}.webp` });

// Behind the scenes: short making-of clips (Drive or YouTube links, or a self-hosted .mp4).
// Shown under the photos when a link is set.
export const behindTheScenesVideos: VideoSlot[] = [];

export function isSelfHosted(url: string | null): url is string {
  return !!url && url.startsWith("/") && url.endsWith(".mp4");
}

// Turns a Drive or YouTube share link into an embeddable URL. Returns null for anything else.
export function toEmbedUrl(url: string | null): string | null {
  if (!url) return null;
  const drive = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/);
  if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`;
  const youtube = url.match(/(?:youtube\.com\/(?:watch\?v=|live\/|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}?rel=0`;
  return null;
}
