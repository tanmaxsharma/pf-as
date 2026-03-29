// ✓ Production-ready — Pitara Filmz
"use client";

import gsap from "gsap";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import {
  ScrollTrigger,
  clipPathReveal,
  fadeInUp,
  initGSAP,
  killAllAnimations,
  staggerReveal,
} from "@/lib/gsap";

export type ScrollAnimationType =
  | "fadeInUp"
  | "staggerReveal"
  | "clipPathReveal";

export interface UseScrollAnimationOptions {
  once?: boolean;
  start?: string;
}

/**
 * Runs a GSAP preset when the ref element enters the viewport (ScrollTrigger).
 */
export function useScrollAnimation(
  ref: RefObject<Element | null>,
  animationType: ScrollAnimationType,
  options?: UseScrollAnimationOptions,
): void {
  const { once = true, start = "top 85%" } = options ?? {};
  const ran = useRef(false);

  useLayoutEffect(() => {
    initGSAP();
    const el = ref.current;
    if (!el) return;

    let activeTween: gsap.core.Tween | gsap.core.Timeline | undefined;

    const st = ScrollTrigger.create({
      trigger: el,
      start,
      once,
      onEnter: () => {
        if (once && ran.current) return;
        ran.current = true;
        if (animationType === "fadeInUp") {
          activeTween = fadeInUp(el);
        } else if (animationType === "staggerReveal") {
          const children = el.querySelectorAll("[data-stagger]");
          const targets = children.length ? children : el.children;
          activeTween = staggerReveal(targets);
        } else {
          activeTween = clipPathReveal(el);
        }
      },
    });

    return () => {
      st.kill();
      activeTween?.kill();
    };
  }, [ref, animationType, once, start]);
}

export function useInView(
  ref: RefObject<Element | null>,
  threshold = 0.2,
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, threshold]);

  return inView;
}

export function useParallax(
  ref: RefObject<Element | null>,
  speed = 0.35,
): void {
  useLayoutEffect(() => {
    initGSAP();
    const el = ref.current;
    if (!el) return;

    const tween = gsap.fromTo(
      el,
      { y: -40 * speed },
      {
        y: 40 * speed,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [ref, speed]);
}

export type GSAPSetupFn = (g: typeof gsap) => void;

/**
 * Scoped GSAP context with automatic revert on unmount.
 * Pass `setup` to register tweens/timelines tied to `scopeRef`.
 */
export function useGSAPContext(
  scopeRef: RefObject<HTMLElement | null>,
  setup?: GSAPSetupFn,
): void {
  useLayoutEffect(() => {
    initGSAP();
    const el = scopeRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      setup?.(gsap);
    }, el);

    return () => {
      ctx.revert();
    };
  }, [scopeRef, setup]);
}

export { killAllAnimations };
