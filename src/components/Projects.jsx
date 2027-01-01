import { LINKS } from '../content';
import sama from '../assets/work/sama-desktop.webp';
import option from '../assets/work/option-desktop.webp';
import awj from '../assets/work/awj-desktop.webp';
import samaPhone from '../assets/work/sama-phone.webp';
import optionPhone from '../assets/work/option-phone.webp';
import awjPhone from '../assets/work/awj-phone.webp';
import { Arrow } from './Shared';
import { useEffect, useRef } from 'react';
import { PROJECT_PAGES, pagePath } from '../seoPages';

const WORK = [
  { id: 'sama', url: LINKS.sama, shot: sama, phone: samaPhone, height: 2596 },
  { id: 'option', url: LINKS.option, shot: option, phone: optionPhone, height: 3580 },
  { id: 'awj', url: LINKS.awj, shot: awj, phone: awjPhone, height: 3080, newYear: true },
];

export default function Projects({ t, language }) {
  const p = t.projects;
  const list = useRef(null);
  useEffect(() => {
    if (!list.current || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('preview-visible', entry.isIntersecting));
    }, { threshold: 0.45 });
    list.current.querySelectorAll('.project').forEach((project) => observer.observe(project));
    return () => observer.disconnect();
  }, []);
  return (
    <section id="projects" className="projects dark">
      <div className="wrap">
        <h2>{p.title}</h2>
        <p className="projects-note">{p.text}</p>
        <div className="project-list" ref={list}>
          {WORK.map(({ id, url, shot, phone, height, newYear }) => {
            const copy = p.items[id];
            return (
              <a key={id} className="project" href={url} target="_blank" rel="noreferrer">
                <img className="project-shot" src={shot} width="1280" height={height} alt={`${p.shot} ${copy.name}`} loading="lazy" decoding="async" />
                <span className="project-phone"><img src={phone} width="480" height="3200" alt="" loading="lazy" decoding="async" /></span>
                {newYear && <span className="project-badge">{p.newYear}</span>}
                <div className="project-text">
                  <h3 dir="auto">{copy.name}</h3>
                  <p>{copy.text}</p>
                  <span className="project-visit">{p.visit}<Arrow /></span>
                </div>
              </a>
            );
          })}
        </div>
        <nav className="project-details" aria-label={language === 'ar' ? 'تفاصيل المشاريع' : 'Project details'}>
          {PROJECT_PAGES.map((page) => <a key={page.path} href={pagePath(page, language)}>{page[language].title} <span aria-hidden="true">↗</span></a>)}
        </nav>
      </div>
    </section>
  );
}
