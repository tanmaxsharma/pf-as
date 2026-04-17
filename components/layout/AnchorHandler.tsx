"use client";

import { useEffect } from "react";
import { getLenis } from "@/lib/lenis";

export default function AnchorHandler() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest(
        "a[href^='#']",
      ) as HTMLAnchorElement | null;

      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      const target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();
      getLenis()?.scrollTo(target as HTMLElement, {
        offset: -64, // matches your --nav-h: 64px
        duration: 1.2,
      });
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}