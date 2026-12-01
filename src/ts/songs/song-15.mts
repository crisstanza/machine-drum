import { INSTRUMENTS, SONG_GENDERS, SONG_KEYS } from "../enums/enums.mjs";
import { MDSong } from "../types/types.mjs";

type DrumOptions = {
  crash?: boolean;
  extraKick?: boolean;
  ride?: boolean;
  fill?: boolean;
  lighter?: boolean;
};

type Chord = {
  root: string;
  fifth: string;
  octave: string;
  guitar: string[];
};

const A: Chord = { root: "A0", fifth: "E1", octave: "A1", guitar: ["A2", "Cs3", "E3"] };
const D: Chord = { root: "D1", fifth: "A1", octave: "D2", guitar: ["D3", "Fs3", "A3"] };
const E: Chord = { root: "E1", fifth: "B1", octave: "E2", guitar: ["E3", "Gs3", "B3"] };
const Fs: Chord = { root: "Fs1", fifth: "Cs2", octave: "Fs2", guitar: ["Fs2", "A2", "Cs3"] };

const drumBar = ({ crash = false, extraKick = false, ride = false, fill = false, lighter = false }: DrumOptions = {}): string[][] => {
  const data: string[][] = Array.from({ length: 32 }, () => []);
  for (let step = 0; step < 32; step += 4) {
    data[step].push(ride ? "Ds2" : lighter && (step === 16 || step === 24) ? "As1" : "Fs1");
  }
  data[0].push("B0");
  data[16].push("B0");
  data[8].push("D1");
  data[24].push("D1");
  if (extraKick) {
    data[12].push("B0");
    data[28].push("B0");
  }
  if (crash) {
    data[0].push("Cs2");
  }
  if (fill) {
    data[20].push("G1");
    data[24].push("A1");
    data[28].push("B1");
    data[30].push("D2");
  }
  return data;
};

const bassBar = (chord: Chord, variation = false): string[][] => {
  const data: string[][] = Array.from({ length: 32 }, () => []);
  const notes = variation ? [chord.root, chord.fifth, chord.root, chord.octave, chord.root, chord.fifth, chord.octave, chord.fifth] : [chord.root, chord.root, chord.fifth, chord.root, chord.root, chord.fifth, chord.octave, chord.fifth];
  notes.forEach((note, index) => data[index * 4].push(note));
  return data;
};

const guitarBar = (chord: Chord, pattern: "verse" | "drive" | "sustain" = "drive"): string[][] => {
  const data: string[][] = Array.from({ length: 32 }, () => []);
  const steps = pattern === "verse" ? [0, 8, 16, 24] : pattern === "sustain" ? [0, 16] : [0, 4, 8, 12, 16, 20, 24, 28];
  for (const step of steps) {
    data[step].push(...chord.guitar);
  }
  return data;
};

const melodyBar = (notes: (string | null)[]): string[][] => {
  const data: string[][] = Array.from({ length: 32 }, () => []);
  notes.forEach((note, index) => {
    if (note) {
      data[index * 4].push(note);
    }
  });
  return data;
};

const bars = (patterns: string[][][]): string[][] => patterns.flat();
const bassSection = (progression: Chord[], variation = false): string[][] => bars(progression.map((chord, index) => bassBar(chord, variation && index % 2 === 1)));
const guitarSection = (progression: Chord[], pattern: "verse" | "drive" | "sustain" = "drive"): string[][] => bars(progression.map((chord) => guitarBar(chord, pattern)));
const silence = (barCount: number): string[][] => Array.from({ length: barCount * 32 }, () => []);
const part = (data: string[][], repeat = 1) => ({ repeat, beats: [{ repeat: 1, data }] });

const introDrums = bars([drumBar({ crash: true, lighter: true }), drumBar({ lighter: true }), drumBar({ extraKick: true }), drumBar({ crash: true, extraKick: true, fill: true })]);
const verseOneDrums = bars([drumBar({ lighter: true }), drumBar({ lighter: true }), drumBar({ extraKick: true, lighter: true }), drumBar({ fill: true, lighter: true }), drumBar({ lighter: true }), drumBar({ extraKick: true, lighter: true }), drumBar({ ride: true, lighter: true }), drumBar({ fill: true })]);
const preChorusDrums = bars([drumBar({ lighter: true }), drumBar({ extraKick: true }), drumBar({ crash: true }), drumBar({ crash: true, extraKick: true, fill: true })]);
const chorusDrums = bars([drumBar({ crash: true, extraKick: true }), drumBar({ extraKick: true }), drumBar({ crash: true }), drumBar({ extraKick: true, fill: true }), drumBar({ crash: true, ride: true }), drumBar({ extraKick: true, ride: true }), drumBar({ crash: true, ride: true }), drumBar({ extraKick: true, fill: true })]);
const verseTwoDrums = bars([drumBar({ crash: true, lighter: true }), drumBar({ extraKick: true, lighter: true }), drumBar({ ride: true, lighter: true }), drumBar({ fill: true, lighter: true }), drumBar({ lighter: true }), drumBar({ extraKick: true, lighter: true }), drumBar({ crash: true, lighter: true }), drumBar({ extraKick: true, fill: true })]);
const bridgeDrums = bars([drumBar({ crash: true, lighter: true }), drumBar({ lighter: true }), drumBar({ lighter: true }), drumBar({ extraKick: true, fill: true, lighter: true }), drumBar({ crash: true }), drumBar({ extraKick: true }), drumBar({ ride: true }), drumBar({ crash: true, extraKick: true, fill: true })]);
const soloDrums = bars([drumBar({ crash: true, ride: true, extraKick: true }), drumBar({ ride: true }), drumBar({ ride: true, extraKick: true }), drumBar({ ride: true, fill: true }), drumBar({ crash: true, ride: true, extraKick: true }), drumBar({ ride: true, extraKick: true }), drumBar({ ride: true }), drumBar({ crash: true, ride: true, extraKick: true, fill: true })]);
const outroDrums = bars([drumBar({ crash: true, extraKick: true }), drumBar({ ride: true, extraKick: true }), drumBar({ crash: true }), drumBar({ crash: true })]);

const introBass = bassSection([A, A, D, E]);
const verseOneBass = bassSection([A, A, D, E, A, A, Fs, E], true);
const preChorusBass = bassSection([D, E, Fs, E], true);
const chorusBass = bassSection([A, E, Fs, D, A, E, D, E], true);
const verseTwoBass = bassSection([A, D, Fs, E, A, D, Fs, E], true);
const bridgeBass = bassSection([Fs, D, A, E, Fs, D, E, E], true);
const soloBass = bassSection([A, D, Fs, E, A, D, Fs, E], true);
const outroBass = bassSection([A, D, E, A]);

const introGuitar = guitarSection([A, A, D, E], "verse");
const verseOneGuitar = guitarSection([A, A, D, E, A, A, Fs, E], "verse");
const preChorusGuitar = guitarSection([D, E, Fs, E]);
const chorusGuitar = guitarSection([A, E, Fs, D, A, E, D, E]);
const verseTwoGuitar = guitarSection([A, D, Fs, E, A, D, Fs, E], "verse");
const bridgeGuitar = guitarSection([Fs, D, A, E, Fs, D, E, E], "sustain");
const soloBackingGuitar = guitarSection([A, D, Fs, E, A, D, Fs, E], "verse");
const outroGuitar = guitarSection([A, D, E, A], "sustain");

const introLead = bars([melodyBar([null, "E4", "Fs4", "A4", null, "E4", "Cs4", "B3"]), melodyBar(["A3", null, "Cs4", "E4", "Fs4", null, "E4", null]), melodyBar([null, "Fs4", "A4", "B4", null, "A4", "Fs4", "E4"]), melodyBar(["Gs4", null, "B4", null, "A4", "Gs4", "Fs4", "E4"])]);
const verseLead = silence(8);
const preChorusLead = bars([melodyBar([null, null, "Fs4", null, "A4", null, "B4", null]), melodyBar([null, "Gs4", null, "B4", null, "Cs5", null, "B4"]), melodyBar(["A4", null, "Cs5", null, "E5", null, "Cs5", null]), melodyBar(["B4", null, "Cs5", "B4", "A4", null, "Gs4", "Fs4"])]);
const chorusLead = bars([melodyBar(["Cs5", null, "A4", null, "E4", null, "A4", null]), melodyBar(["B4", null, "Cs5", null, "B4", null, "A4", "Gs4"]), melodyBar(["Cs5", null, "A4", null, "Fs4", null, "A4", null]), melodyBar(["D5", null, "Cs5", "B4", "A4", null, "Gs4", null]), melodyBar(["Cs5", null, "A4", null, "E4", null, "A4", null]), melodyBar(["B4", null, "Cs5", null, "B4", null, "Cs5", "B4"]), melodyBar(["D5", null, "Cs5", null, "B4", null, "A4", "B4"]), melodyBar(["Gs4", null, "B4", null, "Cs5", "B4", "A4", null])]);
const bridgeLead = bars([melodyBar(["Fs4", null, null, "A4", null, null, "Cs5", null]), melodyBar(["D5", null, null, "Cs5", null, "A4", null, null]), melodyBar(["A4", null, "Cs5", null, "E5", null, null, "Cs5"]), melodyBar(["B4", null, null, "Cs5", "B4", null, "Gs4", null]), melodyBar(["Fs4", null, "A4", null, "Cs5", null, "E5", null]), melodyBar(["D5", null, "Cs5", null, "A4", null, "Fs4", null]), melodyBar(["Gs4", null, "B4", null, "B4", null, "D5", "Cs5"]), melodyBar(["B4", "Cs5", "D5", null, "Cs5", null, "B4", null])]);
const soloLead = bars([melodyBar(["A4", null, "Cs5", "E5", "D5", null, "E5", "Cs5"]), melodyBar(["B4", null, "D5", "E5", "D5", null, "E5", "B4"]), melodyBar(["A4", "Cs5", "E5", null, "D5", "E5", "Cs5", "A4"]), melodyBar(["Gs4", null, "B4", "E5", "D5", null, "E5", "B4"]), melodyBar(["Cs5", null, "B4", "A4", "Cs5", null, "B4", "A4"]), melodyBar(["D5", null, "Cs5", "B4", "Cs5", null, "A4", "Fs4"]), melodyBar(["B4", "Cs5", "D5", null, "Cs5", null, "B4", "A4"]), melodyBar(["Cs5", null, "B4", "Gs4", "A4", null, "Fs4", "Gs4"])]);
const outroLead = bars([melodyBar(["Cs5", null, "A4", null, "E4", null, null, null]), melodyBar(["D5", null, "A4", null, "Fs4", null, null, null]), melodyBar(["B4", null, "Gs4", null, "E4", null, null, null]), melodyBar(["A4", null, null, null, null, null, null, null])]);

const finalDrums = [...drumBar({ crash: true }), ...Array.from({ length: 31 }, () => [])];
const finalBass = [["A1"], ...Array.from({ length: 31 }, () => [])];
const finalGuitar = [["A2", "Cs3", "E3"], ...Array.from({ length: 31 }, () => [])];
const finalLead = [["A4"], ...Array.from({ length: 31 }, () => [])];

export const song_15: MDSong = {
  name: "Noite em Movimento",
  gender: SONG_GENDERS.POP_ROCK,
  key: SONG_KEYS.A,
  timeSignature: {
    topNumber: 4,
    bottomNumber: 4,
  },
  bpm: 155,
  subdivisions: 8,
  repeat: false,
  volume: 0.5,
  prompt: "Agora faça mais uma, bem extensa e com partes diferentes, no estilo pop rock / rock. No mínimo 3 minutos. Utilize vários instrumentos, base e solo. Bem animada!",
  data: {
    tracks: [
      {
        name: "Bateria",
        instrument: INSTRUMENTS.DRUMS,
        mute: false,
        volume: 1,
        parts: [part(introDrums), part(verseOneDrums, 2), part(preChorusDrums, 2), part(chorusDrums, 2), part(verseTwoDrums, 2), part(preChorusDrums, 2), part(chorusDrums, 2), part(bridgeDrums), part(soloDrums, 2), part(chorusDrums, 2), part(outroDrums), part(finalDrums)],
      },
      {
        name: "Baixo",
        instrument: INSTRUMENTS.BASS,
        mute: false,
        volume: 1,
        parts: [part(introBass), part(verseOneBass, 2), part(preChorusBass, 2), part(chorusBass, 2), part(verseTwoBass, 2), part(preChorusBass, 2), part(chorusBass, 2), part(bridgeBass), part(soloBass, 2), part(chorusBass, 2), part(outroBass), part(finalBass)],
      },
      {
        name: "Guitarra base",
        instrument: INSTRUMENTS.GUITAR_CLEAN,
        mute: false,
        volume: 0.8,
        parts: [part(introGuitar), part(verseOneGuitar, 2), part(preChorusGuitar, 2), part(chorusGuitar, 2), part(verseTwoGuitar, 2), part(preChorusGuitar, 2), part(chorusGuitar, 2), part(bridgeGuitar), part(soloBackingGuitar, 2), part(chorusGuitar, 2), part(outroGuitar), part(finalGuitar)],
      },
      {
        name: "Guitarra solo",
        instrument: INSTRUMENTS.GUITAR_CLEAN,
        mute: false,
        volume: 0.75,
        parts: [part(introLead), part(verseLead, 2), part(preChorusLead, 2), part(chorusLead, 2), part(verseLead, 2), part(preChorusLead, 2), part(chorusLead, 2), part(bridgeLead), part(soloLead, 2), part(chorusLead, 2), part(outroLead), part(finalLead)],
      },
    ],
  },
};
