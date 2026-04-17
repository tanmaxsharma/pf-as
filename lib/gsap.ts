// ✓ Production-ready — Pitara Filmz
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getLenis } from "@/lib/lenis";

let gsapInitialized = false;

function tryRegisterScrollSmoother(): void {
  if (typeof window === "undefined") return;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports, @typescript-eslint/no-explicit-any
    const mod = require("gsap/ScrollSmoother") as any;
    if (mod?.ScrollSmoother) {
      gsap.registerPlugin(mod.ScrollSmoother);
    }
  } catch {
    /* plugin not installed — expected in OSS builds */
  }
}

export function initGSAP(): void {
  if (typeof window === "undefined") return;
  if (gsapInitialized) return;

  gsap.registerPlugin(ScrollTrigger);
  tryRegisterScrollSmoother();

  // Proxy ScrollTrigger to read scroll position from Lenis, not window
  ScrollTrigger.scrollerProxy(document.documentElement, {
    scrollTop(value?: number) {
      const lenis = getLenis();
      if (value !== undefined && lenis) {
        lenis.scrollTo(value, { immediate: true });
      }
      return lenis ? lenis.scroll : window.scrollY;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: document.documentElement.style.transform ? "transform" : "fixed",
  });

  ScrollTrigger.defaults({ scroller: document.documentElement });

  gsapInitialized = true;
}

export type GsapTarget = gsap.TweenTarget;

export interface FadeInUpOptions {
  delay?: number;
  duration?: number;
  y?: number;
  ease?: string;
}

export function fadeInUp(
  element: GsapTarget,
  options?: FadeInUpOptions,
): gsap.core.Tween {
  initGSAP();
  const { delay = 0, duration = 0.85, y = 36, ease = "power3.out" } =
    options ?? {};
  return gsap.fromTo(
    element,
    { autoAlpha: 0, y },
    { autoAlpha: 1, y: 0, duration, delay, ease },
  );
}

export interface StaggerRevealOptions {
  stagger?: number;
  delay?: number;
  duration?: number;
  y?: number;
  ease?: string;
}

export function staggerReveal(
  elements: GsapTarget,
  options?: StaggerRevealOptions,
): gsap.core.Timeline {
  initGSAP();
  const {
    stagger = 0.08,
    delay = 0,
    duration = 0.7,
    y = 28,
    ease = "power3.out",
  } = options ?? {};
  const tl = gsap.timeline({ delay });
  tl.fromTo(
    elements,
    { autoAlpha: 0, y },
    { autoAlpha: 1, y: 0, duration, stagger, ease },
  );
  return tl;
}

export interface ClipPathRevealOptions {
  delay?: number;
  duration?: number;
  ease?: string;
  fromClip?: string;
  toClip?: string;
}

export function clipPathReveal(
  element: GsapTarget,
  options?: ClipPathRevealOptions,
): gsap.core.Tween {
  initGSAP();
  const {
    delay = 0,
    duration = 1.1,
    ease = "power4.inOut",
    fromClip = "inset(0% 0% 100% 0%)",
    toClip = "inset(0% 0% 0% 0%)",
  } = options ?? {};
  gsap.set(element, { clipPath: fromClip });
  return gsap.to(element, { clipPath: toClip, duration, delay, ease });
}

export function horizontalMarquee(
  element: GsapTarget,
  speed = 1,
): gsap.core.Tween {
  initGSAP();
  return gsap.to(element, {
    xPercent: -50,
    ease: "none",
    duration: speed,
    repeat: -1,
  });
}

export interface PinSectionOptions {
  start?: string;
  end?: string;
  pinSpacing?: boolean;
  scrub?: boolean | number;
  markers?: boolean;
}

export function pinSection(
  trigger: Element | string,
  options?: PinSectionOptions,
): ScrollTrigger {
  initGSAP();
  const {
    start = "top top",
    end = "+=100%",
    pinSpacing = true,
    scrub = false,
    markers = false,
  } = options ?? {};
  return ScrollTrigger.create({
    trigger,
    start,
    end,
    pin: true,
    pinSpacing,
    scrub,
    markers,
  });
}

export function killAllAnimations(): void {
  if (typeof window === "undefined") return;
  ScrollTrigger.getAll().forEach((t) => t.kill());
  gsap.globalTimeline.clear();
}

export { gsap, ScrollTrigger };