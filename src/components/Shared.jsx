import { useRef } from 'react';
import emblem from '../assets/nexora-emblem.webp';
import { clamp, reducedMotion, useMagnetic, useScroll } from '../lib/motion';

/* Flat version of the mark. Traced from the Nexora logo. */
const MARK = {
  strokes: ['M12 88 44 26', 'M44 26 67 88', 'M67 88 113 12'],
  head: 'M88 18 113 12 112 38',
  bead: { cx: 69, cy: 14, r: 6 },
};

export function Mark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 125 100" fill="none" stroke="currentColor" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {MARK.strokes.map((d) => <path key={d} d={d} />)}
      <path d={MARK.head} strokeWidth="10" />
      <circle {...MARK.bead} fill="var(--copper)" stroke="none" />
    </svg>
  );
}

export function Brand({ className = '' }) {
  return (
    <span className={`brand ${className}`} dir="ltr">
      <img className="brand-mark" src={emblem} width="62" height="62" alt="" />
      <span className="brand-text">
        <span className="brand-name">NEXORA</span>
        <span className="brand-tail">Tech Solutions</span>
      </span>
    </span>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  );
}

export function Button({ as: Tag = 'a', kind = 'solid', className = '', children, ...props }) {
  const ref = useMagnetic();
  return (
    <Tag ref={ref} className={`btn btn-${kind} ${className}`} {...props}>
      <span className="btn-fill" aria-hidden="true" />
      <span className="btn-label">{children}</span>
    </Tag>
  );
}

/* The surface line between two sections: it arrives as a swell and settles flat. */
export function Swell() {
  const svg = useRef(null);
  const path = useRef(null);
  useScroll(() => {
    if (reducedMotion()) return;
    const top = svg.current.parentElement.getBoundingClientRect().top;
    const p = clamp(1 - top / window.innerHeight);
    if (p <= 0 && top > 0) return;
    const swell = Math.sin(p * Math.PI) * 100;
    path.current.setAttribute('d', `M0 101 C30 ${101 - swell * 1.25} 62 ${101 - swell * 0.15} 100 101 Z`);
  });
  return (
    <svg ref={svg} className="swell" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path ref={path} d="M0 101 L100 101 Z" />
    </svg>
  );
}
