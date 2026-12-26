export default function Why({ t }) {
  return (
    <section id="why" className="why">
      <div className="wrap">
        <h2>{t.why.title}</h2>
        <ul className="why-list">
          {t.why.items.map((item) => (
            <li key={item.name}>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
