import "server-only";
import { videoCatalog, YOUTUBE_CHANNEL_ID, type VideoItem } from "@/data/videos";
import { mergeVideos, parseYoutubeFeed } from "@/lib/videos";

const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`;

/** Catálogo + últimos videos del canal. Si YouTube no responde, queda el catálogo. */
export async function getVideos(): Promise<VideoItem[]> {
  try {
    const response = await fetch(FEED_URL, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return mergeVideos(videoCatalog, parseYoutubeFeed(await response.text()));
  } catch (error) {
    console.warn("[videos] Feed de YouTube no disponible; se usa el catálogo.", error);
    return mergeVideos(videoCatalog, []);
  }
}
