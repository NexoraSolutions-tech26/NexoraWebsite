import { useEffect, useRef, useState } from 'react';
import { LINKS } from '../content';
import { useScroll } from '../lib/motion';
import { Brand } from './Shared';

function LanguageSwitch({ language, onLanguage, full }) {
  return (
    <div className="lang" role="group" aria-label="Language / اللغة">
      <button type="button" aria-pressed={language === 'ar'} onClick={() => onLanguage('ar')} lang="ar" aria-label="العربية">{full ? 'العربية' : 'ع'}</button>
      <button type="button" aria-pressed={language === 'en'} onClick={() => onLanguage('en')} lang="en" aria-label="English">{full ? 'English' : 'EN'}</button>
    </div>
  );
}

export default function Nav({ t, language, onLanguage, onGo, hidden }) {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const header = useRef(null);
  const ids = Object.keys(t.nav);

  useScroll(() => {
    const line = window.innerHeight * 0.25;
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    const current = atEnd ? ids.at(-1) : ids.find((id) => {
      const r = document.getElementById(id).getBoundingClientRect();
      return r.top <= line && r.bottom > line;
    });
    setActive(current || '');
  });

  useEffect(() => {
    if (!open) return undefined;
    const button = menuButton.current;
    const key = (e) => {
      if (e.key === 'Escape') { setOpen(false); button.focus(); }
    };
    const outside = (e) => { if (!header.current.contains(e.target)) setOpen(false); };
    const wide = window.matchMedia('(min-width: 1000px)');
    const close = () => setOpen(false);
    window.addEventListener('keydown', key);
    window.addEventListener('pointerdown', outside);
    wide.addEventListener('change', close);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('pointerdown', outside);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    onGo(id);
  };

  return (
    <header className="nav" ref={header} data-open={open || undefined} data-hidden={hidden || undefined}>
      <a className="nav-home" href="#home" onClick={(e) => go(e, 'home')} aria-label="Nexora Tech Solutions"><Brand /></a>

      <nav className="nav-links" aria-label={t.menuOpen}>
        {ids.map((id) => (
          <a key={id} href={`#${id}`} onClick={(e) => go(e, id)} aria-current={active === id ? 'true' : undefined}>{t.nav[id]}</a>
        ))}
      </nav>

      <div className="nav-end">
        <LanguageSwitch language={language} onLanguage={onLanguage} />
        <a className="nav-wa" href={LINKS.whatsapp} target="_blank" rel="noreferrer">{t.whatsapp}</a>
        <button ref={menuButton} type="button" className="nav-menu" aria-expanded={open} aria-controls="menu" aria-label={open ? t.menuClose : t.menuOpen} onClick={() => setOpen(!open)}>
          <span className="burger" aria-hidden="true" />{!open && t.menuOpen}
        </button>
      </div>

      <div id="menu" className="menu" inert={!open}>
        <LanguageSwitch language={language} onLanguage={onLanguage} full />
        <nav aria-label={t.menuOpen}>
          {ids.map((id) => <a key={id} href={`#${id}`} onClick={(e) => go(e, id)}>{t.nav[id]}</a>)}
        </nav>
        <a className="menu-wa" href={LINKS.whatsapp} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
          {t.whatsapp}
        </a>
      </div>
    </header>
  );
}
