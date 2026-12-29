import assert from "node:assert/strict";
import { test } from "node:test";
import { videoCatalog } from "../src/data/videos";
import { cleanTitle, formatDuration, inferCategory, mergeVideos, parseYoutubeFeed } from "../src/lib/videos";

const entry = (id: string, title: string, path = "watch?v=") =>
  `<entry><yt:videoId>${id}</yt:videoId><title>${title}</title><link rel="alternate" href="https://www.youtube.com/${path}${id}"/><published>2027-01-01T00:00:00+00:00</published></entry>`;

test("el feed se lee con entidades y shorts", () => {
  const feed = parseYoutubeFeed(`<feed><title>Canal</title>${entry("aaaaaaaaaaa", "Yuki &amp; Rubí &#39;x&#39;")}${entry("bbbbbbbbbbb", "Corto", "shorts/")}</feed>`);
  assert.equal(feed.length, 2);
  assert.equal(feed[0].title, "Yuki & Rubí 'x'");
  assert.equal(feed[0].short, false);
  assert.equal(feed[1].short, true);
  assert.deepEqual(parseYoutubeFeed("<html>error</html>"), []);
});

test("la unión no duplica ni incluye shorts, conserva duración y ordena por fecha", () => {
  const known = videoCatalog[3];
  const merged = mergeVideos(videoCatalog, [
    { id: "aaaaaaaaaaa", title: "Nuevo", published: "2027-01-01T00:00:00Z" },
    { id: known.id, title: "Renombrado", published: known.published },
    { id: "bbbbbbbbbbb", title: "Un short", published: "2027-01-02T00:00:00Z", short: true }
  ]);
  assert.equal(merged.length, videoCatalog.length + 1);
  assert.equal(merged[0].id, "aaaaaaaaaaa");
  const updated = merged.find((video) => video.id === known.id);
  assert.equal(updated?.title, "Renombrado");
  assert.equal(updated?.seconds, known.seconds);
});

test("títulos, categorías y duración", () => {
  assert.equal(cleanTitle("Yuki — Está lista | Crónicas de Caelyndor OST"), "Yuki — Está lista");
  assert.equal(cleanTitle("Ep. 1 #shorts"), "Ep. 1");
  assert.equal(inferCategory({ id: "", published: "", title: "La empanada mágica | Parte 1/3" }), "audiolibros");
  assert.equal(inferCategory({ id: "", published: "", title: "SYLVALIS | Banda Sonora Original" }), "musica");
  assert.equal(formatDuration(37), "0:37");
  assert.equal(formatDuration(4327), "1:12:07");
});
