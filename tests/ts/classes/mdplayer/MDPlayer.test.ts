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
});
