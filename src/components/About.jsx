export default function About({ t }) {
  return (
    <section id="about" className="about dark">
      <div className="wrap about-grid">
        <h2 className="about-title">{t.about.title}</h2>
        <p className="about-statement">{t.about.statement}</p>
        <p className="about-note">{t.about.note}</p>
      </div>
    </section>
  );
}
