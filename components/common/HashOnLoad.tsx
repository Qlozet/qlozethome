"use client";
import { useEffect } from "react";

// A link opened fresh with a #section (shared, new tab) lands at the top:
// the browser's own jump runs before the page settles and smooth scrolling
// cancels it. Jump once, without animation, after the page has loaded.
// Moving between pages is handled by Next (data-scroll-behavior on <html>).
export function HashOnLoad() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    const t = window.setTimeout(jump, 50);
    return () => window.clearTimeout(t);
  }, []);
  return null;
}
