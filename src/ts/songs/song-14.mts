import { INSTRUMENTS, SONG_GENDERS, SONG_KEYS } from "../enums/enums.mjs";
import { MDSong } from "../types/types.mjs";

const drumBar = (crash = false, extraKicks: number[] = [], openHiHat = false, roll = false): string[][] => {
  const data: string[][] = Array.from({ length: 32 }, () => []);
  const hiHatSteps = roll ? [0, 4, 8, 12, 16, 20] : [0, 4, 8, 12, 16, 20, 24, 28];

  for (const step of hiHatSteps) {
    data[step].push(openHiHat && (step === 12 || step === 28) ? "As1" : "Fs1");
  }

  data[0].push("B0");
  data[16].push("B0");
  data[8].push("D1");
  if (roll) {
    for (let step = 24; step < 32; step += 2) {
      data[step].push("D1");
    }
    data[31].push("B0", "Cs2");
  } else {
    data[24].push("D1");
  }

  for (const step of extraKicks) {
    data[step].push("B0");
  }

  if (crash) {
    data[0].push("Cs2");
  }

  return data;
};

const introDrums = [...drumBar(true), ...drumBar(false, [12]), ...drumBar(false, [12, 28], true), ...drumBar(true, [], false, true)];

const verseOneDrums = [drumBar(), drumBar(false, [12]), drumBar(), drumBar(false, [28]), drumBar(false, [12]), drumBar(false, [12, 28], true), drumBar(false, [12]), drumBar(false, [28])].flat();

const verseTwoDrums = [drumBar(true, [12]), drumBar(false, [12, 28], true), drumBar(false, [12]), drumBar(false, [12, 28]), drumBar(true, [12]), drumBar(false, [12, 28], true), drumBar(false, [12, 28]), drumBar(false, [], false, true)].flat();

const chorusDrums = [drumBar(true, [12], true), drumBar(false, [12, 28], true), drumBar(true, [12, 28]), drumBar(false, [12, 28], true), drumBar(true, [12]), drumBar(false, [12, 28], true), drumBar(true, [12, 28]), drumBar(false, [12], false, true)].flat();

const verseThreeDrums = [drumBar(false, [12]), drumBar(false, [28]), drumBar(false, [12, 28]), drumBar(false, [12]), drumBar(false, [12, 28], true), drumBar(false, [12]), drumBar(false, [12, 28]), drumBar(false, [], false, true)].flat();

const finalDrums = [drumBar(true, [12, 28], true), drumBar(false, [12, 28], true), drumBar(true, [12, 28], true), drumBar(true, [], false, true), ...Array.from({ length: 8 }, () => [])].flat();

const bassBar = (root: string, fifth: string, octave: string, ending: string): string[][] => {
  const data: string[][] = Array.from({ length: 32 }, () => []);
  const notes = [root, root, fifth, root, root, fifth, octave, ending];
  notes.forEach((note, index) => data[index * 4].push(note.replace(/\d$/, (value) => `${Number(value) + 1}`)));
  return data;
};

const bassSection = (bars: [string, string, string, string][]): string[][] => bars.flatMap(([root, fifth, octave, ending]) => bassBar(root, fifth, octave, ending));

const introBass = bassSection([
  ["E0", "B0", "E1", "B0"],
  ["E0", "B0", "E1", "B0"],
  ["G0", "D1", "G1", "D1"],
  ["A0", "E1", "A1", "B0"],
]);

const verseOneBass = bassSection([
  ["E0", "B0", "E1", "E0"],
  ["E0", "B0", "E1", "E0"],
  ["G0", "D1", "G1", "G0"],
  ["G0", "D1", "G1", "G0"],
  ["A0", "E1", "A1", "A0"],
  ["A0", "E1", "A1", "A0"],
  ["B0", "Fs1", "B1", "B0"],
  ["B0", "Fs1", "B1", "B0"],
]);

const verseTwoBass = bassSection([
  ["E0", "B0", "E1", "E0"],
  ["G0", "D1", "G1", "G0"],
  ["A0", "E1", "A1", "A0"],
  ["B0", "Fs1", "B1", "B0"],
  ["E0", "B0", "E1", "E0"],
  ["G0", "D1", "G1", "G0"],
  ["A0", "E1", "A1", "A0"],
  ["B0", "Fs1", "B1", "E0"],
]);

const chorusBass = bassSection([
  ["E0", "B0", "E1", "E0"],
  ["G0", "D1", "G1", "G0"],
  ["A0", "E1", "A1", "A0"],
  ["B0", "Fs1", "B1", "B0"],
  ["E0", "B0", "E1", "E0"],
  ["G0", "D1", "G1", "G0"],
  ["A0", "E1", "A1", "A0"],
  ["B0", "Fs1", "B1", "E0"],
]);

const verseThreeBass = bassSection([
  ["E0", "B0", "E1", "E0"],
  ["G0", "D1", "G1", "G0"],
  ["A0", "E1", "A1", "A0"],
  ["B0", "Fs1", "B1", "B0"],
  ["E0", "B0", "E1", "E0"],
  ["G0", "D1", "G1", "G0"],
  ["A0", "E1", "A1", "A0"],
  ["B0", "Fs1", "B1", "E0"],
]);

const finalBass = bassSection([
  ["E0", "B0", "E1", "E0"],
  ["G0", "D1", "G1", "G0"],
  ["A0", "E1", "A1", "A0"],
  ["E0", "B0", "E1", "E0"],
]);
finalBass[finalBass.length - 1].push("E1");
finalBass.push(...Array.from({ length: 8 }, () => []));

const part = (data: string[][]) => ({ repeat: 1, beats: [{ repeat: 1, data }] });

export const song_14: MDSong = {
  name: "Abertura de Aço",
  gender: SONG_GENDERS.ROCK,
  key: SONG_KEYS.E,
  timeSignature: {
    topNumber: 4,
    bottomNumber: 4,
  },
  bpm: 140,
  subdivisions: 8,
  repeat: false,
  volume: 0.5,
  prompt: "Seguindo os exemplos da pasta `songs` e compreendendo como o player funciona (classe `MDPlayer`), vamos começar a criar uma nova música (`song-14.mts`).\n" + "Esta música deve ser no gênero `ROCK` e vai possuir apenas 1 trilha de BATERIA.\n" + "Vamos fazer por partes. Quero que você crie primeiro apenas 1 introdução de 4 compassos, finalizando com um rolo, que abrirá espaço para o primeiro verso. Mas por ora, faça apenas a introdução de 4 compassos com o rolo no final.\n" + "--\n" + "Ficou legal, mas o rolo no final está muito rápido, muito enrolado. Faça ele ser mais suave.\n" + "--\n" + "Ok, agora vamos fazer as 2 primeiras estrofes. 2 estrofes de 8 compassos cada, encerrando com um suave rolo que apresentará o refrão.\n" + "--\n" + "Agora adicione 1 refrão, mais 1 estrofe, refrão e final.\n" + "--\n" + "Agora adicione uma linha de baixo.\n" + "--\n" + "O baixo está muito grave. Altere para usar notas mais altas, ou mesmo aumente 1 oitava.",

  data: {
    tracks: [
      {
        name: "Bateria",
        instrument: INSTRUMENTS.DRUMS,
        mute: false,
        volume: 1,
        parts: [part(introDrums), part(verseOneDrums), part(verseTwoDrums), part(chorusDrums), part(verseThreeDrums), part(chorusDrums), part(finalDrums)],
      },
      {
        name: "Baixo",
        instrument: INSTRUMENTS.BASS,
        mute: false,
        volume: 1,
        parts: [part(introBass), part(verseOneBass), part(verseTwoBass), part(chorusBass), part(verseThreeBass), part(chorusBass), part(finalBass)],
      },
    ],
  },
};
