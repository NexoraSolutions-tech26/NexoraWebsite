import { useEffect, useRef } from 'react';

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const range = (v, a, b) => clamp((v - a) / (b - a));
export const easeOut = (t) => 1 - Math.pow(1 - t, 4);
export const easeInOut = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - Math.pow(-2 * t + 2, 4) / 2);

/* One shared scroll/resize loop: every subscriber runs in the same frame. */
const subscribers = new Set();
let queued = false;
const flush = () => {
  queued = false;
  subscribers.forEach((fn) => fn());
};
const queue = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(flush);
};

function subscribe(fn) {
  if (!subscribers.size) {
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
  }
  subscribers.add(fn);
  queue();
  return () => {
    subscribers.delete(fn);
    if (!subscribers.size) {
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    }
  };
}

export function useScroll(fn) {
  const latest = useRef(fn);
  useEffect(() => { latest.current = fn; queue(); });
  useEffect(() => subscribe(() => latest.current()), []);
}

/* Adds .in once, when the element enters the viewport. */
export function useReveal(margin = '0px 0px -18% 0px') {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.add('in');
      io.disconnect();
    }, { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return ref;
}

/* A light pull towards the pointer. Fine pointers only. */
export function useMagnetic(strength = 0.22) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (reducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${(e.clientX - r.left - r.width / 2) * strength}px`);
      el.style.setProperty('--my', `${(e.clientY - r.top - r.height / 2) * strength}px`);
      el.style.setProperty('--hx', `${e.clientX - r.left}px`);
    };
    const leave = () => {
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [strength]);
  return ref;
}
