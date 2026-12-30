import { PAGE_DEFINITIONS, pagePath } from '../seoPages';
import { useRef } from 'react';
import emblem from '../assets/nexora-emblem.webp';

export default function About({ t, language, onGo }) {
  const dialog = useRef(null);
  const trigger = useRef(null);
  const ar = language === 'ar';
  const details = PAGE_DEFINITIONS[0][language];
  const open = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
    event.preventDefault();
    dialog.current.showModal();
  };
  const requestQuote = () => {
    dialog.current.close();
    onGo('quote');
  };
  return (
    <section id="about" className="about dark">
      <div className="wrap about-grid">
        <h2 className="about-title">{t.about.title}</h2>
        <p className="about-statement">{t.about.statement}</p>
        <p className="about-note">{t.about.note}</p>
        <a ref={trigger} className="about-more" href={pagePath(PAGE_DEFINITIONS[0], language)} onClick={open} aria-haspopup="dialog">
          {ar ? 'المزيد عن Nexora' : 'More about Nexora'} <span aria-hidden="true">↗</span>
        </a>
      </div>
      <dialog ref={dialog} className="about-dialog" aria-labelledby="about-dialog-title"
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}
        onClose={() => { if (document.activeElement === document.body) trigger.current?.focus(); }}>
        <div className="about-dialog-inner">
          <div className="about-dialog-head">
            <svg className="about-dialog-art" viewBox="0 0 240 160" fill="none" aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${12 + i * 5} 148 L ${77 + i * 5} 18 L ${119 + i * 5} 116 L ${198 + i * 3} 8`} />)}
            </svg>
            <button type="button" className="about-dialog-close" onClick={() => dialog.current.close()} aria-label={ar ? 'إغلاق' : 'Close'} autoFocus>×</button>
            <div className="about-dialog-brand"><img src={emblem} alt="" width="48" height="48" /><span>NEXORA <small>TECH SOLUTIONS</small></span></div>
            <span className="about-dialog-label">{ar ? 'من رام الله، فلسطين' : 'From Ramallah, Palestine'}</span>
            <h2 id="about-dialog-title">{details.title}</h2>
            <p>{details.description}</p>
          </div>
          <div className="about-dialog-content">
            {details.sections.map(([heading, body]) => (
              <section key={heading}><h3>{heading}</h3><p>{body}</p></section>
            ))}
          </div>
          <div className="about-dialog-actions">
            <button type="button" className="about-dialog-cta" onClick={requestQuote}>{ar ? 'اطلب عرض سعر' : 'Request a quote'} <span aria-hidden="true">↗</span></button>
            <a href={pagePath(PAGE_DEFINITIONS[0], language)}>{ar ? 'رابط صفحة الشركة' : 'Company page'}</a>
          </div>
        </div>
      </dialog>
    </section>
  );
}
