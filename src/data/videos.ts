/**
 * Videos del canal de YouTube (@caelyndor_bard) que se muestran en /videos.
 *
 * Los videos nuevos aparecen solos: `src/lib/server/youtubeFeed.ts` lee el feed
 * público del canal, que trae únicamente los 15 más recientes. Este catálogo
 * conserva los anteriores y aporta la duración, que el feed no informa.
 */
export const YOUTUBE_CHANNEL_ID = "UCpp-HYUnzDt-dyDI83rA0iw";
export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@caelyndor_bard";

export type VideoCategory = "cortos" | "audiolibros" | "musica" | "shorts";

export type VideoSource = {
  /** ID de YouTube: lo que va después de watch?v= */
  id: string;
  /** Título tal como está en YouTube. */
  title: string;
  published: string;
  seconds?: number;
  short?: boolean;
  /** Sólo si la categoría deducida del título no corresponde. */
  category?: VideoCategory;
};

export type VideoItem = {
  id: string;
  title: string;
  published: string;
  seconds?: number;
  category: VideoCategory;
};

export const videoCategories: { value: VideoCategory; label: string }[] = [
  { value: "cortos", label: "Cortos y videoclips" },
  { value: "audiolibros", label: "Audiolibros" },
  { value: "musica", label: "Música" },
  { value: "shorts", label: "Shorts" }
];

export const videoCatalog: VideoSource[] = [
  { id: "gzt8mjyoHiA", title: "Nunca había visto a mi mamá así ❄️⚔️ Nayara vs Orvhal #Shorts #caelyndor #anime", published: "2026-12-29T13:31:17.000Z", seconds: 36, short: true },
  { id: "jqXwgUHGQQA", title: "NAYARA VS ORVHAL: Glacies Hastam ❄️ | Corto anime | Crónicas de Caelyndor (ES SUB)", published: "2026-12-29T13:06:56.000Z", seconds: 740 },
  { id: "2tAXYY66Sn8", title: "Nadie se prepara para un soporte 🎻🌹 YA DISPONIBLE #shorts  #caelyndor #anime", published: "2026-12-29T12:59:23.000Z", seconds: 33, short: true },
  { id: "wQ0twlnDFho", title: "Aria y Adagio vs Connell | Poema de Bragi | Anime original Crónicas de Caelyndor (ES SUB)", published: "2026-12-29T12:52:01.000Z", seconds: 872 },
  { id: "Z7jDZOLjbSg", title: "NAYARA VS ORVHAL — Glacies Hastam ❄️ | International Festival Cut (ENG SUB)", published: "2026-12-28T22:14:24.000Z", seconds: 650 },
  { id: "cdbPE2DFzYw", title: "NAYARA VS ORVHAL: Glacies Hastam ❄️ | Corto anime | Crónicas de Caelyndor", published: "2026-12-23T15:11:54.000Z", seconds: 704 },
  { id: "TTa6G3ee9bs", title: "Fuego y Hielo contra un Titán de Lava | Yuki & Rubí vs. Ifrit — Crónicas de Caelyndor", published: "2026-12-21T13:27:18.000Z", seconds: 165 },
  { id: "lqM7pUQ2AvI", title: "💙 YUKI UA · UNLIMITED ARHESS 🎤⚡ #YukiArhess #Caelyndor #KPop #AnimeMV", published: "2026-11-10T18:06:09.000Z", seconds: 37, short: true },
  { id: "cK5JvHG706U", title: "YUKI UA ❄️ UNLIMITED ARHESS | K-Pop MV · Crónicas de Caelyndor", published: "2026-11-10T15:32:02.000Z", seconds: 211 },
  { id: "JpNkOC1EYVw", title: "SYLVALIS 🌿 | Banda Sonora Original de Caelyndor · 72 Minutos de Música Fantástica JRPG", published: "2026-11-09T12:02:19.000Z", seconds: 4327 },
  { id: "ibBpdK4Jcng", title: "La empanada mágica — Audiolibro completo | Crónicas de Caelyndor", published: "2026-11-09T03:00:14.000Z", seconds: 1654 },
  { id: "YOdUdsZq5OI", title: "LA BRASA QUE NO SE APAGÓ | RUBÍ KAELYNN VAER'SOLYN", published: "2026-11-09T00:51:58.000Z", seconds: 82 },
  { id: "R2QTo7mooEo", title: "La empanada mágica | Parte 3/3 — Las nueve colas", published: "2026-11-08T03:00:17.000Z", seconds: 613 },
  { id: "qcV8C7n2C6Q", title: "La empanada mágica | Parte 2/3 — La cocina astral", published: "2026-11-05T03:00:19.000Z", seconds: 608 },
  { id: "_EQ_6hso4sk", title: "Rubí — Cuando la noche da permiso | Crónicas de Caelyndor OST", published: "2026-11-02T16:00:18.000Z", seconds: 200 },
  { id: "JRfqfT5Sk8c", title: "Aria Ventoleve — La Rosa del Viento | Crónicas de Caelyndor OST", published: "2026-11-02T15:01:03.000Z", seconds: 313 },
  { id: "1T0sX167cQw", title: "La empanada mágica | Parte 1/3 — Cola del Diablo", published: "2026-11-01T03:00:11.000Z", seconds: 487 },
  { id: "BI2Qo_BHbMU", title: "No fue creada. Fue llorada. 🌙 | Cuentos de Lyzi Ep. 1 #shorts", published: "2026-10-15T15:27:45.000Z", seconds: 99, short: true },
  { id: "v024W_FC0eQ", title: "Yuki — Vela aromática | Crónicas de Caelyndor OST", published: "2026-10-15T13:46:42.000Z", seconds: 186 },
  { id: "MWqe4-BfEZA", title: "Un día con María en Glaciem | Audiolibro | Episodio 5/5: La paga · FINAL", published: "2026-10-14T01:43:33.000Z", seconds: 860 },
  { id: "pWGzDliZNe0", title: "Un día con María en Glaciem | Audiolibro | Episodio 4/5: La vitrina de Constanza", published: "2026-10-14T01:41:42.000Z", seconds: 667 },
  { id: "WAu1tUfnTbg", title: "Un día con María en Glaciem | Audiolibro | Episodio 3/5: Impecable", published: "2026-10-14T01:39:51.000Z", seconds: 676 },
  { id: "WYMycqKnXwI", title: "Un día con María en Glaciem | Audiolibro | Episodio 2/5: La sopa de Ricardo", published: "2026-10-14T01:38:29.000Z", seconds: 698 },
  { id: "jdMLgvXXo34", title: "Un día con María en Glaciem | Audiolibro | Episodio 1/5: La mañana en el palacio", published: "2026-10-14T01:36:29.000Z", seconds: 599 },
  { id: "a87KG2I1DF8", title: "Un día con María en Glaciem — Audiolibro completo | Crónicas de Caelyndor", published: "2026-10-10T18:55:33.000Z", seconds: 3458 },
  { id: "qm6-yqBlsas", title: "Rubí — Nunca hubo un demonio | Crónicas de Caelyndor #shorts", published: "2026-10-06T02:27:04.000Z", seconds: 18, short: true },
  { id: "7BAA1aNcT1o", title: "Rubí — Nunca hubo un demonio | Crónicas de Caelyndor OST", published: "2026-10-06T02:26:02.000Z", seconds: 188 },
  { id: "xwjVfJON8ks", title: "Lyzi — Fui llorada | Crónicas de Caelyndor OST", published: "2026-09-28T18:17:11.000Z", seconds: 287 },
  { id: "QEibVnQ_iiM", title: "Yuki — Está lista | Crónicas de Caelyndor OST", published: "2026-09-28T17:29:02.000Z", seconds: 263 },
  { id: "gXwLLe8pGi4", title: "Rubí — Yo no nací, yo estallé | Crónicas de Caelyndor OST", published: "2026-09-28T16:22:03.000Z", seconds: 193 }
];
