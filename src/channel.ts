import { SAGA_TEASER_CROP, type SagaLong, type StoryDiorama } from "@winplaybox-yt/style-divine-painted";
import { dharmSankatForDay, dharmSankatMeta, dharmSankatQuestion } from "../content/questions";
import { dharmSankatWeekLong, DS_WEEK } from "../content/weekly-long";
import { lookFor } from "./looks";
import { CHANNEL, dateOfPost, SCHEDULE, WEEKLY, type ChannelId } from "./schedule";

export interface PostMeta {
  title: string;
  description: string;
  tags: string[];
  caption: string;
  language: string;
  categoryId: string;
  madeForKids?: boolean;
  teaser?: { start: number; length: number; banner: string; crop: { w: number; x: number } };
}

const account = {
  socialAccount: "epicbharatsaga",
  narrated: true,
  autoPublish: false,
  youtubeTokenSecret: "YT_TOKEN_EPICBHARATSAGA",
  metaSecretPrefix: "META_EBS",
  youtubeHandle: "@EpicBharatSaga",
  pinterestSecretPrefix: "PINTEREST_EBS",
} as const;

export function resolveShort(n: number): StoryDiorama {
  const props = dharmSankatForDay(n);
  const style = lookFor(n, dateOfPost(CHANNEL, n));
  return style ? { ...props, style } : props;
}

function weeklyMeta(n: number): PostMeta {
  const p = dharmSankatWeekLong(n);
  const qs = Array.from({ length: DS_WEEK }, (_, i) => dharmSankatQuestion((n - 1) * DS_WEEK + i + 1));
  const introSec = p.scenes.slice(0, p.introScenes).reduce((a, s) => a + s.seconds, 0);
  const firstLen = p.scenes.slice(p.chapters[0]!.startScene, p.chapters[1]!.startScene).reduce((a, s) => a + s.seconds, 0);
  return {
    title: `Mahabharat aur Ramayan ke 7 Sabse Bade Sawaal — Faisla Aapka 🤔 | Dharm Sankat Hafta ${n}`,
    description: [
      "Har sawaal ke dono paksh, granthon se. Faisla aapka — comment mein sawaal number + jawab likhiye (jaise 1A, 2B).",
      "", "Is video mein:", ...qs.map((q, i) => `${i + 1}. ${q.title}`), "",
      "Sources:", ...qs.map((q, i) => `${i + 1}. ${q.sources}`), "",
      "Roz subah naya Dharm Sankat Shorts pe — subscribe @EpicBharatSaga",
      "#mahabharat #ramayan #dharmsankat #sanatandharma #hindumythology"
    ].join("\n"),
    tags: ["dharm sankat", "mahabharat", "ramayan", "mahabharat ke sawaal", "hindu mythology", "sanatan dharma", "epic bharat saga", ...qs.map((q) => q.leftName.toLowerCase())].slice(0, 30),
    caption: "Is hafte ke 7 Dharm Sankat — pehla yahan, baaki sab YouTube pe! 🤔\n#mahabharat #ramayan #dharmsankat #reels",
    teaser: { start: introSec, length: firstLen, banner: "Baaki 6 sawaal YouTube pe", crop: SAGA_TEASER_CROP },
    language: "hi",
    categoryId: "27"
  };
}

export const CHANNELS = {
  "dharm-sankat": {
    ...SCHEDULE[CHANNEL], ...account, id: CHANNEL, name: "Dharm Sankat (EpicBharatSaga)",
    composition: "EpicBharatSaga", longForm: false, resolve: resolveShort, meta: dharmSankatMeta,
  },
  "dharm-sankat-long": {
    ...SCHEDULE[WEEKLY], ...account, id: WEEKLY, name: "Dharm Sankat — Weekly (long)",
    composition: "EpicBharatSagaLong", longForm: true, resolve: dharmSankatWeekLong, meta: weeklyMeta,
  },
} as const;

export function meta(channel: ChannelId, n: number): PostMeta {
  return CHANNELS[channel].meta(n);
}

export function resolve(channel: ChannelId, n: number): StoryDiorama | SagaLong {
  return CHANNELS[channel].resolve(n);
}
