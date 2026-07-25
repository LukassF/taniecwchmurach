import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollRevealOptions {
  /** Vertical offset (px) the element(s) slide in from. */
  y?: number;
  /** Horizontal offset (px) the element(s) slide in from. */
  x?: number;
  duration?: number;
  /** Delay (s) between each matched child when `selector` is set. */
  stagger?: number;
  ease?: string;
  /** ScrollTrigger start position for the container. */
  start?: string;
  /** If set, animates the matched descendants individually instead of the container. */
  selector?: string;
}

/** Attach the returned ref to a container to slide + fade it in as it scrolls into view. */
export function useScrollReveal<T extends HTMLElement>(options: ScrollRevealOptions = {}) {
  const {
    y = 40,
    x = 0,
    duration = 0.8,
    stagger = 0.12,
    ease = "power3.out",
    start = "top 85%",
    selector,
  } = options;
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const targets = selector ? el.querySelectorAll(selector) : el;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y, x, opacity: 0 },
        {
          y: 0,
          x: 0,
          opacity: 1,
          duration,
          stagger,
          ease,
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: "play none none reverse",
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [y, x, duration, stagger, ease, start, selector]);

  return ref;
}
