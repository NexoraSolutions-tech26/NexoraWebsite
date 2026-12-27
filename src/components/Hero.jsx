import { useEffect, useRef, useState } from 'react';
import { createLiquid, holePath } from '../lib/liquid';
import { clamp, easeInOut, easeOut, lerp, range, reducedMotion } from '../lib/motion';
import { Arrow, Button, Mark } from './Shared';

/* Data lines that run in from the edges and end where the mark forms. */
const STREAMS = [
  'M-40 120 C260 140 380 380 720 400', 'M-40 300 C240 260 420 470 720 415', 'M-40 520 C200 560 460 380 720 425',
  'M-40 760 C260 780 420 500 720 440', 'M180 940 C260 700 560 640 720 450', 'M560 940 C520 760 700 640 725 455',
  'M1480 90 C1180 110 1060 330 720 400', 'M1480 270 C1220 330 1000 300 720 410', 'M1480 480 C1180 420 1020 520 720 425',
  'M1480 700 C1240 740 980 520 720 435', 'M1220 940 C1180 720 900 660 722 450', 'M880 -40 C900 160 760 220 722 380',
  'M420 -40 C460 180 640 200 716 380',
];

const BUILD = 1.9;   /* seconds until the mark is whole */
const OPEN = 2.95;   /* the page starts to open */
const END = 3.95;

export default function Hero({ t, language, intro, onOpen, onIntroEnd, onGo }) {
  const root = useRef(null);
  const canvas = useRef(null);
  const dark = useRef(null);
  const anchor = useRef(null);
  const skip = useRef(false);
  const engine = useRef(null);
  const [flat, setFlat] = useState(false);
  const [open, setOpen] = useState(false);
  const latest = useRef({});
  useEffect(() => { latest.current = { intro, onOpen, onIntroEnd }; });

  useEffect(() => {
    const el = root.current;
    const still = reducedMotion();
    const playing = latest.current.intro && !still;
    const liquid = engine.current || (canvas.current && createLiquid(canvas.current));
    engine.current = liquid;
    let alive = true;
    let raf = 0;
    let w = 0;
    let h = 0;
    let home = { x: 0, y: 0, s: 1 };
    let visible = true;
    let opened = false;
    let ended = !playing;
    let frozen = false;
    let zero = 0;
    let last = 0;
    let clock = 0;
    let quality = 1;
    const slow = { n: 0, sum: 0 };
    const target = { x: 1.25, y: -0.35, on: 1 };
    const pointer = { x: 1.25, y: -0.35 };
    const rot = [0, 0];
    skip.current = false;
    if (playing) setOpen(false);

    const measure = () => {
      w = el.clientWidth;
      /* the opening fills the screen even though the section is shorter */
      h = Math.max(el.clientHeight, dark.current?.clientHeight || 0);
      const a = anchor.current;
      home = { x: a.offsetLeft + a.offsetWidth / 2, y: a.offsetTop + a.offsetHeight / 2, s: Math.min(a.offsetWidth / 2.5, a.offsetHeight / 1.95) };
      if (liquid) {
        liquid.resize(w, h);
        liquid.drawInk(el);
      }
    };

    const openPage = () => {
      if (opened) return;
      opened = true;
      setOpen(true);
      latest.current.onOpen();
    };
    const endIntro = () => {
      openPage();
      ended = true;
      document.body.style.overflow = '';
      latest.current.onIntroEnd();
    };

    const draw = (time) => {
      const start = { x: w / 2, y: h * 0.4, s: Math.min(w * 0.27, h * 0.2) };
      const p = ended ? 1 : easeInOut(range(time, OPEN - 0.15, END));
      const x = lerp(start.x, home.x, p);
      const y = lerp(start.y, home.y, p);
      const s = lerp(start.s, home.s, p);
      const radius = ended ? 0 : easeInOut(range(time, OPEN, END + 0.1)) * Math.hypot(w, h) * 1.05;
      if (dark.current && ended) dark.current.style.visibility = 'hidden';
      else if (dark.current) dark.current.style.clipPath = radius > 0 ? holePath(w, h, x, y, radius, time) : '';
      liquid?.render({
        time: still ? 1.2 : time,
        center: [x, y],
        scale: s,
        form: ended ? 1 : easeOut(range(time, 0.1, BUILD)),
        spill: 0,
        rot,
        pointer: [pointer.x, pointer.y, target.on],
        hole: [x, y, radius, ended ? 1 : 0],
        ink: [ended ? 1 : range(time, OPEN + 0.35, END), ended ? 0 : range(time, 1.5, 2)],
      });
    };

    const adapt = (dt) => {
      if (!liquid || frozen) return;
      slow.n += 1;
      slow.sum += dt;
      if (slow.n < 14) return;
      const mean = slow.sum / slow.n;
      slow.n = 0;
      slow.sum = 0;
      if (mean > 24 && quality > 0.42) {
        quality *= mean > 45 ? 0.6 : 0.8;
        liquid.setQuality(Math.max(quality, 0.42));
      } else if (mean > 70 && ended) {
        /* too heavy for this device: keep one clean still frame */
        frozen = true;
        quality = 1;
        liquid.setQuality(1);
      }
    };

    const frame = (now) => {
      if (!alive) return;
      if (!zero) { zero = now; last = now; }
      let time = (now - zero) / 1000;
      if (skip.current && !ended && time < OPEN) {
        zero = now - OPEN * 1000;
        time = OPEN;
      }
      if (now - last < 400) adapt(now - last);
      last = now;
      if (!ended && time >= OPEN + 0.2) openPage();
      if (!ended && time >= END + 0.1) endIntro();
      const k = 0.09;
      pointer.x += (target.x - pointer.x) * k;
      pointer.y += (target.y - pointer.y) * k;
      if (!still) {
        rot[0] += (clamp(pointer.x * 0.16, -0.32, 0.32) + 0.09 * Math.sin(time * 0.45) - rot[0]) * k;
        rot[1] += (clamp(-pointer.y * 0.12, -0.22, 0.22) - rot[1]) * k;
      }
      clock = time;
      draw(time);
      if ((still || frozen) && ended) return;
      if (visible) raf = requestAnimationFrame(frame);
      else raf = 0;
    };

    const move = (e) => {
      const r = el.getBoundingClientRect();
      target.x = clamp((e.clientX - r.left - home.x) / home.s, -2.6, 2.6);
      target.y = clamp(-(e.clientY - r.top - home.y) / home.s, -1.6, 1.6);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf && zero && !still && !frozen) {
        slow.n = 0;
        slow.sum = 0;
        raf = requestAnimationFrame(frame);
      }
    });
    const ro = new ResizeObserver(() => {
      if (!zero) return;
      measure();
      draw(still || frozen ? 1.2 : clock);
    });
    const hurry = () => { skip.current = true; };

    if (!liquid) setFlat(true);
    const fonts = Promise.all([
      document.fonts.load('800 80px "Alexandria Variable"', 'نصنع'),
      document.fonts.load('800 80px "Alexandria Variable"', 'NEXORA'),
    ]);
    Promise.race([fonts, new Promise((r) => { setTimeout(r, 1500); })]).then(() => {
      if (!alive) return;
      measure();
      if (!playing) openPage();
      draw(0);
      raf = requestAnimationFrame(frame);
      io.observe(el);
      ro.observe(el);
      if (canvas.current) ro.observe(canvas.current);
    });

    window.addEventListener('pointermove', move, { passive: true });
    if (playing) {
      document.body.style.overflow = 'hidden';
      ['wheel', 'touchmove', 'keydown'].forEach((n) => window.addEventListener(n, hurry, { passive: true }));
    }
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', move);
      document.body.style.overflow = '';
      ['wheel', 'touchmove', 'keydown'].forEach((n) => window.removeEventListener(n, hurry));
    };
  }, [language]);

  return (
    <section id="home" className="hero" ref={root} data-open={open || undefined} data-intro={intro || undefined}>
      <div className="hero-copy">
        <h1 className="hero-title">
          {language === 'ar' ? <>
            <span className="hero-line"><span data-ink="hero">نطوّر مواقع ويب</span></span>
            <span className="hero-line"><span data-ink="hero">تنمّي أعمالك</span></span>
          </> : <span className="hero-line"><span data-ink="hero">{t.hero.title}</span></span>}
        </h1>
        <div className="hero-foot">
          <p className="hero-sub">{t.hero.sub}</p>
          <div className="hero-actions">
            <Button href="#quote" onClick={(e) => { e.preventDefault(); onGo('quote'); }}>{t.hero.primary}<Arrow /></Button>
            <Button kind="line" href="#projects" onClick={(e) => { e.preventDefault(); onGo('projects'); }}>{t.hero.secondary}</Button>
          </div>
        </div>
      </div>
      <span className="hero-anchor" ref={anchor} aria-hidden="true" />

      {intro && (
        <div className="intro" ref={dark} dir="ltr" lang="en">
          <svg className="intro-streams" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
            {STREAMS.map((d, i) => <path key={d} d={d} pathLength="1" style={{ '--i': i }} />)}
          </svg>
          <p className="intro-word" data-ink="intro">NEXORA</p>
          <p className="intro-line"><b>2027</b><i /><span>A New Digital Chapter</span></p>
        </div>
      )}

      {flat ? <Mark className="hero-flat" /> : <canvas className="hero-canvas" ref={canvas} aria-hidden="true" />}
      {intro && <button type="button" className="intro-skip" onClick={() => { skip.current = true; }}>{t.introSkip}</button>}
    </section>
  );
}
