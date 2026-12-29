import type { VideoCategory, VideoItem, VideoSource } from "../data/videos";

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

function decodeXml(text: string) {
  return text.replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (whole, dec, hex, name) => {
    if (dec) return String.fromCodePoint(Number(dec));
    if (hex) return String.fromCodePoint(parseInt(hex, 16));
    return ENTITIES[name] ?? whole;
  });
}

/** Lee el feed Atom público de un canal de YouTube. */
export function parseYoutubeFeed(xml: string): VideoSource[] {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(([, entry]) => {
    const id = entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1];
    const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1];
    const published = entry.match(/<published>([^<]+)<\/published>/)?.[1];
    if (!id || !title || !published) return [];
    return [{ id, title: decodeXml(title), published, short: entry.includes("youtube.com/shorts/") }];
  });
}

export function inferCategory({ title, short, category }: VideoSource): VideoCategory {
  if (category) return category;
  if (short) return "shorts";
  if (/audiolibro|\bparte \d+\/\d+/i.test(title)) return "audiolibros";
  if (/\bOST\b|banda sonora/i.test(title)) return "musica";
  return "cortos";
}

/** Quita hashtags y la firma del canal, que en la propia web sobran. */
export function cleanTitle(title: string) {
  const clean = title
    .replace(/#[\p{L}\p{N}_]+/gu, "")
    .replace(/\s*[|·—]\s*Crónicas de Caelyndor(?:\s+OST)?\s*$/iu, "")
    .trim();
  return clean || title;
}

/** Une catálogo y feed sin duplicar; del feed manda el título vigente. */
export function mergeVideos(catalog: VideoSource[], feed: VideoSource[]): VideoItem[] {
  const byId = new Map(catalog.map((video) => [video.id, video]));
  for (const video of feed) {
    const known = byId.get(video.id);
    byId.set(video.id, { ...known, ...video, short: video.short || known?.short });
  }
  return [...byId.values()]
    .sort((a, b) => Date.parse(b.published) - Date.parse(a.published))
    .map((video) => ({
      id: video.id,
      title: cleanTitle(video.title),
      published: video.published,
      seconds: video.seconds,
      category: inferCategory(video)
    }));
}

export function formatDuration(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = String(seconds % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}
