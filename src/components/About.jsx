import { PAGE_DEFINITIONS, pagePath } from '../seoPages';

export default function About({ t, language }) {
  return (
    <section id="about" className="about dark">
      <div className="wrap about-grid">
        <h2 className="about-title">{t.about.title}</h2>
        <p className="about-statement">{t.about.statement}</p>
        <p className="about-note">{t.about.note}</p>
        <a className="about-more" href={pagePath(PAGE_DEFINITIONS[0], language)}>{language === 'ar' ? 'المزيد عن Nexora' : 'More about Nexora'}</a>
      </div>
    </section>
  );
}
