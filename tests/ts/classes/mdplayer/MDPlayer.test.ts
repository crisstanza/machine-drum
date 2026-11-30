import assert from "node:assert";
import { describe, it } from "node:test";

import { MDPlayer } from "../../../../src/ts/classes/mdplayer/MDPlayer.mjs";
import { MDSong } from "../../../../src/ts/types/types.mjs";

describe(MDPlayer.name, () => {
  it("calcSubdivisionsInterval", () => {
    const interval: number = MDPlayer.calcSubdivisionsInterval({
      bpm: 60, //
      subdivisions: 8,
    } as MDSong);
    assert.equal(interval, 125);
  });

  it("calcSongSteps", () => {
    const player = Object.create(MDPlayer.prototype) as unknown as {
      calcSongSteps(song: MDSong): number;
    };
    const song = {
      data: {
        tracks: [
          {
            parts: [
              {
                repeat: 2,
                beats: [{ repeat: 3, data: [["C1"], ["D1"]] }],
              },
              {
                repeat: 0,
                beats: [{ repeat: 1, data: [["E1"]] }],
              },
            ],
          },
        ],
      },
    } as MDSong;

    assert.equal(player.calcSongSteps(song), 12);
  });

  it("calcSongDuration", () => {
    const player = Object.create(MDPlayer.prototype) as unknown as {
      calcSongDuration(song: MDSong): string;
    };
    const song = {
      bpm: 60,
      subdivisions: 8,
      data: {
        tracks: [
          {
            parts: [{ repeat: 1, beats: [{ repeat: 1, data: [["C1"]] }] }],
          },
        ],
      },
    } as MDSong;

    assert.equal(player.calcSongDuration(song), "00:00");

    song.data.tracks[0].parts[0].repeat = 8;
    assert.equal(player.calcSongDuration(song), "00:01");
  });

  it("calcFriendlySongIndex", () => {
    const player = Object.create(MDPlayer.prototype) as unknown as {
      calcFriendlySongIndex(index: number): string;
    };

    assert.equal(player.calcFriendlySongIndex(-3), "-03");
    assert.equal(player.calcFriendlySongIndex(0), "00");
    assert.equal(player.calcFriendlySongIndex(13), "13");
  });

  it("songFileName", () => {
    const player = Object.create(MDPlayer.prototype) as unknown as {
      songFileName(song: MDSong, songIndex: number): string;
    };
    const song = {
      name: "My: Song/One",
      gender: "rock",
      bpm: 120,
    } as MDSong;

    assert.equal(player.songFileName(song, 2), "My- Song-One (rock, 120bpm).wav");

    song.name = "   ";
    assert.equal(player.songFileName(song, 2), "song-2 (rock, 120bpm).wav");
  });

  it("encodeWav", () => {
    const player = Object.create(MDPlayer.prototype) as unknown as {
      encodeWav(audioBuffer: AudioBuffer): Blob;
    };
    const audioBuffer = {
      numberOfChannels: 1,
      sampleRate: 44_100,
      length: 2,
      getChannelData: () => new Float32Array([0.25, -0.25]),
    } as unknown as AudioBuffer;

    const blob = player.encodeWav(audioBuffer);
    assert.equal(blob.type, "audio/wav");
    assert.equal(blob.size, 66);
  });
});
