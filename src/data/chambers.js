import { CHAMBERS_PART_1 } from "./chambers-part1.js";
import { CHAMBERS_PART_2 } from "./chambers-part2.js";
import { CHAMBERS_PART_3 } from "./chambers-part3.js";

export const CHAMBERS = [
  ...CHAMBERS_PART_1,
  ...CHAMBERS_PART_2,
  ...CHAMBERS_PART_3
];

export function getChamberById(id) {
  return CHAMBERS.find((c) => c.id === id) || CHAMBERS[0];
}
