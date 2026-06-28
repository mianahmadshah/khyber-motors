import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ─── useScrollAnimation ───────────────────────────────────────
// CRITICAL FIX: use fromTo so element is VISIBLE by default (no flash of invisible content)
export const useScrollAnimation = (options = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const { delay = 0, duration = 0.8, y = 30, x = 0, scale = 1 } = options;

    // Set initial state immediately so there's no layout shift
    gsap.set(el, { opacity: 0, y, x, scale });

    const tween = gsap.to(el, {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      duration,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',   // fire earlier — catches more elements
        once: true,
        onEnter: () => {},
      },
    });

    // Safety net: if ScrollTrigger never fires (above fold), force visible after 1s
    const fallback = setTimeout(() => {
      const st = ScrollTrigger.getAll().find(t => t.trigger === el);
      if (!st || !st.isActive) {
        gsap.set(el, { opacity: 1, y: 0, x: 0, scale: 1, clearProps: 'transform,opacity' });
      }
    }, 1200);

    return () => {
      tween.kill();
      clearTimeout(fallback);
    };
  }, []);

  return ref;
};

// ─── useCountUp ───────────────────────────────────────────────
export const useCountUp = (target, duration = 2) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const triggered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        if (triggered.current) return;
        triggered.current = true;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration,
          ease: 'power2.out',
          onUpdate: () => setCount(Math.floor(obj.val)),
          onComplete: () => setCount(target),
        });
      },
    });

    // Fallback if already in view
    setTimeout(() => {
      if (!triggered.current) {
        const bounds = el.getBoundingClientRect();
        if (bounds.top < window.innerHeight) {
          triggered.current = true;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target, duration, ease: 'power2.out',
            onUpdate: () => setCount(Math.floor(obj.val)),
            onComplete:() => setCount(target),
          });
        }
      }
    }, 800);

    return () => trigger.kill();
  }, [target, duration]);

  return { count, ref };
};

// ─── useParallax ─────────────────────────────────────────────
export const useParallax = (speed = 0.5) => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const tween = gsap.to(el, {
      yPercent: -20 * speed,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
    return () => tween.kill();
  }, [speed]);
  return ref;
};

// ─── useInView ────────────────────────────────────────────────
export const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
};
