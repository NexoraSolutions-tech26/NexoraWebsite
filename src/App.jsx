import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { CONTENT, SERVICE_VALUES } from './content';
import { reducedMotion } from './lib/motion';
import { initAnalytics } from './lib/analytics';
import About from './components/About';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Nav from './components/Nav';
import Projects from './components/Projects';
import Quote from './components/Quote';
import Services from './components/Services';
import Why from './components/Why';

const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* private mode */ } },
};

export default function App() {
  const [language, setLanguage] = useState(() => (store.get('nexora-language') === 'en' ? 'en' : 'ar'));
  /* index.html decides before first paint, so the page never flashes */
  const [intro, setIntro] = useState(() => document.documentElement.dataset.intro === 'play');
  const [navHidden, setNavHidden] = useState(intro);
  const [service, setService] = useState(SERVICE_VALUES[0]);
  const t = CONTENT[language];

  useEffect(() => {
    initAnalytics();
    const html = document.documentElement;
    html.lang = language;
    html.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = t.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.seoDescription);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', t.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', t.seoDescription);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', language === 'ar' ? 'ar_PS' : 'en_US');
  }, [language, t]);

  const changeLanguage = (next) => {
    if (next === language) return;
    /* stay on the section being read while the layout mirrors */
    const middle = window.innerHeight / 2;
    const section = [...document.querySelectorAll('main > [id], .footer')].find((s) => {
      const r = s.getBoundingClientRect();
      return r.top <= middle && r.bottom > middle;
    });
    const before = section?.getBoundingClientRect();
    const share = before ? -before.top / before.height : 0;
    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
    flushSync(() => setLanguage(next));
    store.set('nexora-language', next);
    if (section) {
      const after = section.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + after.top + share * after.height, behavior: 'instant' });
    }
  };

  const go = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;
    /* leave the heading clear of the fixed bar */
    const top = id === 'home' ? 0 : target.getBoundingClientRect().top + window.scrollY - 60;
    window.scrollTo({ top, behavior: reducedMotion() ? 'instant' : 'smooth' });
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    history.replaceState(null, '', id === 'home' ? window.location.pathname + window.location.search : `#${id}`);
  }, []);

  return (
    <>
      <a className="skip" href="#about">{t.skipToContent}</a>
      <Nav t={t} language={language} onLanguage={changeLanguage} onGo={go} hidden={navHidden} />
      <main>
        <Hero
          t={t}
          language={language}
          intro={intro}
          onOpen={() => setNavHidden(false)}
          onIntroEnd={() => {
            document.documentElement.dataset.intro = 'done';
            setIntro(false);
          }}
          onGo={go}
        />
        <About key={`about-${language}`} t={t} language={language} onGo={go} />
        <Services t={t} language={language} onRequest={(value) => { setService(value); go('quote'); }} />
        <Projects t={t} language={language} />
        <Why t={t} />
        <Quote t={t} service={service} onService={setService} />
      </main>
      <Footer t={t} onGo={go} />
    </>
  );
}
