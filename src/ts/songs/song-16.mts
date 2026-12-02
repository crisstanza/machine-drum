import { INSTRUMENTS, SONG_GENDERS, SONG_KEYS } from "../enums/enums.mjs";
import { MDSong } from "../types/types.mjs";

type DrumOptions = {
  crash?: boolean;
  ride?: boolean;
  openHat?: boolean;
  extraKicks?: number[];
  fill?: "light" | "main" | "tom" | "snare";
};

const drumBar = ({ crash = false, ride = false, openHat = false, extraKicks = [], fill }: DrumOptions = {}): string[][] => {
  const data: string[][] = Array.from({ length: 32 }, () => []);

  for (let step = 0; step < 32; step += 4) {
    data[step].push(openHat && (step === 12 || step === 28) ? "As1" : ride ? "Ds2" : "Fs1");
  }

  data[0].push("B0");
  data[16].push("B0");
  data[8].push("D1");
  data[24].push("D1");

  for (const step of extraKicks) {
    data[step].push("B0");
  }
  if (crash) {
    data[0].push("Cs2");
  }

  if (fill === "light") {
    data[20].push("G1");
    data[24].push("A1");
    data[28].push("B1");
  } else if (fill === "main") {
    data[20].push("G1");
    data[24].push("A1");
    data[26].push("B1");
    data[28].push("C2");
    data[30].push("D2");
  } else if (fill === "tom") {
    data[16].push("G1");
    data[20].push("A1");
    data[24].push("B1");
    data[28].push("D2");
  } else if (fill === "snare") {
    data[24].push("D1");
    data[28].push("D1");
    data[30].push("D1");
  }

  return data;
};

const bars = (patterns: string[][][]): string[][] => patterns.flat();
const part = (data: string[][], repeat = 1) => ({ repeat, beats: [{ repeat: 1, data }] });

const intro = bars([
  drumBar({ crash: true }),
  drumBar({}),
]);

const main = bars([
  drumBar({ crash: true }),
  drumBar({ openHat: true }),
  drumBar({}),
  drumBar({ extraKicks: [12, 20, 28], fill: "snare" }),
  drumBar({ crash: true }),
  drumBar({ openHat: true }),
  drumBar({ extraKicks: [12, 28] }),
  drumBar({ extraKicks: [12, 20, 28], fill: "main" }),
]);

const verse = bars([
  drumBar({}),
  drumBar({}),
  drumBar({ openHat: true }),
  drumBar({ extraKicks: [12, 20, 28], fill: "main" }),
  drumBar({}),
  drumBar({ openHat: true }),
  drumBar({}),
  drumBar({ extraKicks: [12, 20, 28], fill: "snare" }),
]);

const chorus = bars([
  drumBar({ crash: true, extraKicks: [12] }),
  drumBar({ openHat: true, extraKicks: [12, 28] }),
  drumBar({ crash: true, extraKicks: [12] }),
  drumBar({ openHat: true, extraKicks: [12, 28] }),
  drumBar({ crash: true }),
  drumBar({ extraKicks: [12, 28] }),
  drumBar({ crash: true, extraKicks: [12, 28] }),
  drumBar({ extraKicks: [12, 20, 28], fill: "snare" }),
]);

const solo = bars([
  drumBar({ crash: true, extraKicks: [12] }),
  drumBar({ ride: true, extraKicks: [12, 28] }),
  drumBar({ ride: true, extraKicks: [12] }),
  drumBar({ ride: true, extraKicks: [12, 28], fill: "main" }),
  drumBar({ crash: true, ride: true, extraKicks: [12] }),
  drumBar({ ride: true, extraKicks: [12, 28] }),
  drumBar({ ride: true, extraKicks: [12, 28] }),
  drumBar({ ride: true, extraKicks: [12, 20, 28], fill: "main" }),
]);

const interlude = bars([
  drumBar({ crash: true, extraKicks: [12, 28] }),
  drumBar({ extraKicks: [12, 20, 28], fill: "snare" }),
  drumBar({ extraKicks: [12, 28] }),
  drumBar({ extraKicks: [12, 28], fill: "snare" }),
  drumBar({}),
  drumBar({ extraKicks: [12, 28] }),
  drumBar({ extraKicks: [12, 28] }),
  drumBar({ extraKicks: [12, 20, 28], fill: "main" }),
  drumBar({ crash: true, extraKicks: [12] }),
  drumBar({ extraKicks: [12, 28] }),
  drumBar({ extraKicks: [12, 28] }),
  drumBar({ extraKicks: [12, 20, 28], fill: "tom" }),
]);

const outro = bars([
  drumBar({ crash: true, extraKicks: [12] }),
  drumBar({ ride: true, extraKicks: [12, 28] }),
  drumBar({ crash: true, ride: true, extraKicks: [12] }),
  drumBar({ ride: true, extraKicks: [12, 28], fill: "light" }),
  drumBar({ crash: true, extraKicks: [12] }),
  drumBar({ extraKicks: [12, 28] }),
  drumBar({ crash: true, extraKicks: [12, 28] }),
  drumBar({ extraKicks: [12, 20, 28], fill: "main" }),
]);

const ending = bars([
  drumBar({ crash: true, extraKicks: [12, 28] }),
  drumBar({ extraKicks: [12, 28] }),
  drumBar({ crash: true, extraKicks: [12, 28] }),
  drumBar({ crash: true, extraKicks: [12, 20, 28], fill: "main" }),
]);

export const song_16: MDSong = {
  name: "Back In Black",
  gender: SONG_GENDERS.ROCK,
  key: SONG_KEYS.E,
  timeSignature: {
    topNumber: 4,
    bottomNumber: 4,
  },
  bpm: 94,
  subdivisions: 8,
  repeat: false,
  volume: 0.5,
  prompt: "Monte esta música na bateria, criando um novo arquivo na pasta `songs`: Back In Black - AC/DC.",
  data: {
    tracks: [
      {
        name: "Bateria",
        instrument: INSTRUMENTS.DRUMS,
        mute: false,
        volume: 1,
        parts: [
          part(intro),
          part(main),
          part(verse, 2),
          part(chorus, 2),
          part(verse, 2),
          part(chorus, 2),
          part(solo, 3),
          part(chorus, 2),
          part(interlude),
          part(chorus, 2),
          part(outro, 2),
          part(ending),
        ],
      },
    ],
  },
};
