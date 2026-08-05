"use client";

import { useState, useEffect, useRef, RefObject } from "react";

interface InViewOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

/**
 * Hook to check if an element is currently in viewport using IntersectionObserver.
 * @returns [ref, isInView] tuple
 */
export function useInView(options: InViewOptions = {}): [RefObject<HTMLDivElement | null>, boolean] {
  const { threshold = 0.1, rootMargin = "0px", triggerOnce = true } = options;
  const ref = useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting && triggerOnce) {
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => {
      if (el && !triggerOnce) {
        observer.unobserve(el);
      }
    };
  }, [threshold, rootMargin, triggerOnce]);

  return [ref, isInView];
}
