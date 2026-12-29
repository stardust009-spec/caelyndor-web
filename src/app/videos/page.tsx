import type { Metadata } from "next";
import { SectionIntro } from "@/components/SectionIntro";
import { VideosBrowser } from "@/components/VideosBrowser";
import { YOUTUBE_CHANNEL_URL } from "@/data/videos";
import { getVideos } from "@/lib/server/youtubeFeed";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "@/styles/videos.css";

export const revalidate = 3600;

const description =
  "Cortos animados, videoclips, audiolibros y música de Crónicas de Caelyndor, para ver sin salir del portal.";

export const metadata: Metadata = {
  title: "Videos",
  description,
  alternates: { canonical: "/videos" },
  openGraph: {
    type: "website",
    title: "Videos | Caelyndor",
    description,
    url: `${SITE_URL}/videos`,
    siteName: SITE_NAME,
    images: ["/opengraph-image.jpg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Videos | Caelyndor",
    description,
    images: ["/opengraph-image.jpg"]
  }
};

export default async function VideosPage() {
  const videos = await getVideos();
  return (
    <section className="page-section">
      <div className="container">
        <SectionIntro eyebrow="Canal de Caelyndor" title="Videos" text={description} />
        <VideosBrowser videos={videos} />
        <p className="videos-channel">
          <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer">
            Ver el canal en YouTube
          </a>
        </p>
      </div>
    </section>
  );
}
