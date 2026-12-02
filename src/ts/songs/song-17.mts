import { INSTRUMENTS, SONG_GENDERS, SONG_KEYS } from "../enums/enums.mjs";
import { MDSong } from "../types/types.mjs";

type DrumOptions = {
  crash?: boolean;
  ride?: boolean;
  openHat?: boolean;
  alternateRide?: boolean;
  kicks?: number[];
  snare?: number[];
  fill?: "light" | "main" | "tom" | "long";
};

const drumBar = ({
  crash = false,
  ride = false,
  openHat = false,
  alternateRide = false,
  kicks = [0, 16],
  snare = [8, 24],
  fill,
}: DrumOptions = {}): string[][] => {
  const data: string[][] = Array.from({ length: 32 }, () => []);

  for (let step = 0; step < 32; step += 4) {
    data[step].push(openHat && (step === 12 || step === 28) ? "As1" : alternateRide ? "B2" : ride ? "Ds2" : "Fs1");
  }

  for (const step of kicks) {
    data[step].push("B0");
  }
  for (const step of snare) {
    data[step].push("D1");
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
    data[28].push("C2");
    data[30].push("D2");
  } else if (fill === "long") {
    for (let step = 20; step < 32; step += 2) {
      data[step].push(step < 24 ? "G1" : step < 28 ? "A1" : "D1");
    }
  }

  return data;
};

const bars = (patterns: string[][][]): string[][] => patterns.flat();
const part = (data: string[][], repeat = 1) => ({ repeat, beats: [{ repeat: 1, data }] });

const intro = bars([
  drumBar({ openHat: true, kicks: [0, 8, 16, 24], snare: [8, 24], fill: "light" }),
  drumBar({ ride: true, kicks: [0, 12, 16, 24], snare: [8, 24] }),
  drumBar({ ride: true, kicks: [0, 16], snare: [8, 24] }),
  drumBar({ ride: true, kicks: [0, 16], snare: [8, 24], fill: "long" }),
  drumBar({ crash: true, kicks: [0, 12, 16, 24], snare: [8, 24] }),
  drumBar({ alternateRide: true, kicks: [0, 16, 24], snare: [8, 24] }),
  drumBar({ ride: true, kicks: [0, 16], snare: [8, 24] }),
  drumBar({ ride: true, kicks: [0, 16], snare: [8, 24], fill: "main" }),
]);

const verse = bars([
  drumBar({ crash: true, kicks: [0, 12, 16, 24], snare: [8, 24] }),
  drumBar({ openHat: true, kicks: [0, 12, 16], snare: [8, 24] }),
  drumBar({ openHat: true, kicks: [0, 12, 16], snare: [8, 24] }),
  drumBar({ openHat: true, kicks: [0, 12, 16, 24], snare: [8, 24], fill: "main" }),
  drumBar({ kicks: [0, 12, 16], snare: [8, 24] }),
  drumBar({ openHat: true, kicks: [0, 12, 16], snare: [8, 24] }),
  drumBar({ openHat: true, kicks: [0, 12, 16, 24], snare: [8, 24] }),
  drumBar({ ride: true, kicks: [0, 12, 16, 24], snare: [8, 24], fill: "main" }),
]);

const verseTwo = bars([
  drumBar({ crash: true, kicks: [0, 12, 16], snare: [8, 24] }),
  drumBar({ openHat: true, kicks: [0, 12, 16, 24], snare: [8, 24] }),
  drumBar({ openHat: true, kicks: [0, 12, 16], snare: [8, 24] }),
  drumBar({ openHat: true, kicks: [0, 12, 16, 24], snare: [8, 24], fill: "main" }),
  drumBar({ openHat: true, kicks: [0, 12, 16], snare: [8, 24] }),
  drumBar({ openHat: true, kicks: [0, 12, 16, 24], snare: [8, 24] }),
  drumBar({ ride: true, kicks: [0, 12, 16, 24], snare: [8, 24] }),
  drumBar({ ride: true, kicks: [0, 12, 16, 24], snare: [8, 24], fill: "long" }),
]);

const chorus = bars([
  drumBar({ crash: true, kicks: [0, 12, 16], snare: [8, 24] }),
  drumBar({ alternateRide: true, kicks: [0, 12, 16, 24], snare: [8, 24] }),
  drumBar({ alternateRide: true, kicks: [0, 16], snare: [8, 24] }),
  drumBar({ alternateRide: true, kicks: [0, 12, 16, 24], snare: [8, 24], fill: "main" }),
  drumBar({ crash: true, kicks: [0, 12, 16], snare: [8, 24] }),
  drumBar({ alternateRide: true, kicks: [0, 12, 16, 24], snare: [8, 24] }),
  drumBar({ alternateRide: true, kicks: [0, 16], snare: [8, 24] }),
  drumBar({ ride: true, kicks: [0, 12, 16, 24], snare: [8, 24], fill: "long" }),
]);

const chorusTwo = bars([
  drumBar({ crash: true, kicks: [0, 12, 16], snare: [8, 24] }),
  drumBar({ alternateRide: true, kicks: [0, 12, 16, 24], snare: [8, 24] }),
  drumBar({ alternateRide: true, kicks: [0, 16], snare: [8, 24] }),
  drumBar({ alternateRide: true, kicks: [0, 12, 16, 24], snare: [8, 24], fill: "main" }),
  drumBar({ crash: true, kicks: [0, 12, 16], snare: [8, 24] }),
  drumBar({ alternateRide: true, kicks: [0, 12, 16, 24], snare: [8, 24] }),
  drumBar({ alternateRide: true, kicks: [0, 12, 16], snare: [8, 24] }),
  drumBar({ ride: true, kicks: [0, 12, 16, 24], snare: [8, 24], fill: "main" }),
  drumBar({ crash: true, kicks: [0, 12, 16], snare: [8, 24] }),
  drumBar({ alternateRide: true, kicks: [0, 12, 16, 24], snare: [8, 24] }),
  drumBar({ alternateRide: true, kicks: [0, 12, 16], snare: [8, 24] }),
  drumBar({ openHat: true, kicks: [0, 12, 16, 24], snare: [8, 24], fill: "long" }),
]);

const bridge = bars([
  drumBar({ crash: true, ride: true, kicks: [0, 8, 12, 16], snare: [8, 20] }),
  drumBar({ ride: true, kicks: [0, 8, 12, 16], snare: [8, 20] }),
  drumBar({ ride: true, kicks: [0, 8, 12, 16], snare: [8, 20] }),
  drumBar({ ride: true, kicks: [0, 8, 12, 16], snare: [8, 20], fill: "tom" }),
  drumBar({ ride: true, kicks: [0, 8, 12, 16], snare: [8, 20] }),
  drumBar({ ride: true, kicks: [0, 8, 12, 16], snare: [8, 20] }),
  drumBar({ ride: true, kicks: [0, 8, 12, 16], snare: [8, 20], fill: "light" }),
  drumBar({ ride: true, kicks: [0, 8, 12, 16], snare: [8, 20], fill: "long" }),
]);

const outro = bars([
  drumBar({ crash: true, kicks: [0, 8, 12, 16], snare: [8, 24] }),
  drumBar({ kicks: [0, 8, 12, 16], snare: [8, 24], fill: "light" }),
  drumBar({ kicks: [0, 8, 12, 16], snare: [8, 24] }),
  drumBar({ kicks: [0, 8, 12, 16], snare: [8, 20, 24], fill: "main" }),
  drumBar({ crash: true, kicks: [0, 8, 12, 16], snare: [8, 24] }),
  drumBar({ kicks: [0, 8, 12, 16], snare: [8, 24] }),
  drumBar({ openHat: true, kicks: [0, 8, 12, 16], snare: [8, 24] }),
  drumBar({ ride: true, kicks: [0, 8, 12, 16], snare: [8, 24], fill: "tom" }),
  drumBar({ crash: true, kicks: [0, 8, 12, 16], snare: [8, 24] }),
  drumBar({ alternateRide: true, kicks: [0, 8, 12, 16], snare: [8, 24] }),
  drumBar({ alternateRide: true, kicks: [0, 8, 12, 16], snare: [8, 24] }),
  drumBar({ alternateRide: true, kicks: [0, 8, 12, 16], snare: [8, 20, 24], fill: "long" }),
]);

export const song_17: MDSong = {
  name: "Careless Whisper",
  gender: SONG_GENDERS.ROCK,
  key: SONG_KEYS.E,
  timeSignature: {
    topNumber: 4,
    bottomNumber: 4,
  },
  bpm: 75,
  subdivisions: 8,
  repeat: false,
  volume: 0.5,
  prompt: "Now, this: Careless Whisper Drums by Seether.",
  data: {
    tracks: [
      {
        name: "Bateria",
        instrument: INSTRUMENTS.DRUMS,
        mute: false,
        volume: 1,
        parts: [
          part(intro),
          part(verse),
          part(verse, 2),
          part(chorus),
          part(verseTwo),
          part(chorusTwo),
          part(bridge),
          part(chorus),
          part(chorusTwo),
          part(outro),
        ],
      },
    ],
  },
};
