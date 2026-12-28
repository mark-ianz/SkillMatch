"use client";

import { useSmoothScroll } from "./useSmoothScroll";

/** Drop this in a layout to give every page under it the smooth scroll. */
export default function SmoothScroll() {
  useSmoothScroll();
  return null;
}
