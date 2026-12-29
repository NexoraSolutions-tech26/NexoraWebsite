import { SERVICE_VALUES, TECHNOLOGIES } from '../content';
import { useReveal } from '../lib/motion';
import { Arrow } from './Shared';

const ICONS = [
  'm8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16',
  'M20 11a8 8 0 0 0-14.5-3.5L3 10M3 4v6h6M4 13a8 8 0 0 0 14.5 3.5L21 14M21 20v-6h-6',
  'M12 3 4 6v5.5c0 4.7 3.3 8.2 8 9.5 4.7-1.3 8-4.8 8-9.5V6l-8-3ZM8.5 12l2.5 2.5 4.5-5',
];

export default function Services({ t, onRequest }) {
  const s = t.services;
  const title = useReveal();
  const list = useReveal();

  return (
    <section id="services" className="services">
      <div className="wrap">
        <h2 className="rise" ref={title}><span>{s.title}</span></h2>
        <div className="service-list" ref={list}>
          {s.items.map((item, i) => (
            <article key={item.name} className="service" style={{ '--i': i }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[i]} /></svg>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
              <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <a href="#quote" aria-label={`${s.ask}: ${item.name}`} onClick={(e) => { e.preventDefault(); onRequest(SERVICE_VALUES[i]); }}>{s.ask}<Arrow /></a>
            </article>
          ))}
        </div>
        <div className="technology-band">
          <div className="technology-heading">
            <h3>{s.techTitle}</h3>
            <p>{s.techNote}</p>
          </div>
          <div className="technology-groups">
            {TECHNOLOGIES.map(({ key, names }) => (
              <div className="technology-group" key={key}>
                <h4>{s.techLabels[key]}</h4>
                <ul dir="ltr">{names.map((name) => <li key={name}>{name}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
