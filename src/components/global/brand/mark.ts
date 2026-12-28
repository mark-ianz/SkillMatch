/**
 * The SkillMatch arrows, drawn on a 1000-unit sheet. The second arrow and the second
 * thin one are the same shapes turned halfway round the dot.
 */
export const ARROW =
  "M501 194C470 267 360 333 361 402C362 488 522 563 488 667L552 670Q569 670 556 682L435 799Q423 811 411 798L303 682Q291 669 308 669L366 668C396 577 229 504 231 397C234 293 377 218 397 149L348 128Q333 121 348 114L498 50Q514 44 516 61L537 196Q540 213 525 206Z";
export const ORBIT = "M554 118C738 141 884 304 884 500M850 471L885 506L921 471";
export const DOT = { cx: 508, cy: 491.3, r: 68 };
export const TURN = `rotate(180 ${DOT.cx} ${DOT.cy})`;
/** The whole mark, and the two big arrows alone for icons too small for the thin ones. */
export const FULL_BOX = "17 0 982 982";
export const SMALL_BOX = "68 51 880 880";
