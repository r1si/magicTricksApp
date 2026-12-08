import { describe, expect, it } from "vitest";
import { resolveOutId, triggerKey, type OutMapping } from "./resolveOut";

const MAPPING: OutMapping = {
  TOP: "out_1",
  RIGHT: "out_2",
  BOTTOM: "out_3",
  LEFT: "out_4",
  TOP_TOUCH: "out_5",
  DEFAULT: "out_1",
};

describe("triggerKey", () => {
  it("direzione nulla → DEFAULT, tocco → variante _TOUCH", () => {
    expect(triggerKey({ direction: null, touch: false })).toBe("DEFAULT");
    expect(triggerKey({ direction: null, touch: true })).toBe("DEFAULT");
    expect(triggerKey({ direction: "LEFT", touch: false })).toBe("LEFT");
    expect(triggerKey({ direction: "LEFT", touch: true })).toBe("LEFT_TOUCH");
  });
});

describe("resolveOutId", () => {
  it("risolve la direzione base e la variante touch", () => {
    expect(resolveOutId(MAPPING, { direction: "RIGHT", touch: false })).toBe(
      "out_2",
    );
    expect(resolveOutId(MAPPING, { direction: "TOP", touch: true })).toBe(
      "out_5",
    );
  });

  it("variante touch non mappata → ricade sulla direzione base", () => {
    expect(resolveOutId(MAPPING, { direction: "RIGHT", touch: true })).toBe(
      "out_2",
    );
  });

  it("ambiguo → DEFAULT; senza DEFAULT né mappa → null", () => {
    expect(resolveOutId(MAPPING, { direction: null, touch: false })).toBe(
      "out_1",
    );
    expect(resolveOutId({}, { direction: "TOP", touch: false })).toBeNull();
  });

  it("direzione non mappata → DEFAULT", () => {
    expect(
      resolveOutId({ DEFAULT: "out_9" }, { direction: "BOTTOM", touch: false }),
    ).toBe("out_9");
  });
});
