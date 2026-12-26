import { LINKS } from '../content';
import sama from '../assets/work/sama-desktop.webp';
import option from '../assets/work/option-desktop.webp';
import samaPhone from '../assets/work/sama-phone.webp';
import optionPhone from '../assets/work/option-phone.webp';
import { Arrow } from './Shared';

const WORK = [
  { id: 'sama', url: LINKS.sama, shot: sama, phone: samaPhone, height: 2596 },
  { id: 'option', url: LINKS.option, shot: option, phone: optionPhone, height: 3580 },
];

export default function Projects({ t }) {
  const p = t.projects;
  return (
    <section id="projects" className="projects dark">
      <div className="wrap">
        <h2>{p.title}</h2>
        <p className="projects-note">{p.text}</p>
        <div className="project-list">
          {WORK.map(({ id, url, shot, phone, height }) => {
            const copy = p.items[id];
            return (
              <a key={id} className="project" href={url} target="_blank" rel="noreferrer">
                <img className="project-shot" src={shot} width="1280" height={height} alt={`${p.shot} ${copy.name}`} loading="lazy" decoding="async" />
                <span className="project-phone"><img src={phone} width="480" height="3200" alt="" loading="lazy" decoding="async" /></span>
                <div className="project-text">
                  <h3 dir="ltr">{copy.name}</h3>
                  <p>{copy.text}</p>
                  <span className="project-visit">{p.visit}<Arrow /></span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
