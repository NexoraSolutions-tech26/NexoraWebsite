import { LINKS } from '../content';
import { Brand, Swell } from './Shared';

const ICONS = {
  linkedin: 'M6.5 8.2H3.2V21h3.3V8.2ZM4.85 3A1.95 1.95 0 1 0 4.85 6.9 1.95 1.95 0 0 0 4.85 3ZM21 13.67c0-3.86-2.06-5.66-4.81-5.66-2.22 0-3.21 1.22-3.76 2.08V8.2H9.13V21h3.3v-6.34c0-1.67.32-3.29 2.39-3.29 2.04 0 2.07 1.91 2.07 3.4V21H21v-7.33Z',
  instagram: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z',
  facebook: 'M13.4 21v-7.6H16l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v1.9H7v3h2.8V21h3.6Z',
  phone: 'M6.6 2.5 9.3 3l1.4 4.3-2 1.6a13 13 0 0 0 6.4 6.4l1.6-2 4.3 1.4.5 2.7a3 3 0 0 1-3 3.6A16 16 0 0 1 3 5.5a3 3 0 0 1 3.6-3Z',
  email: 'M4 4.5h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Zm.6 2L12 12l7.4-5.5H4.6Z',
  place: 'M12 2a7.5 7.5 0 0 1 7.5 7.5c0 5.2-7.5 12.5-7.5 12.5S4.5 14.7 4.5 9.5A7.5 7.5 0 0 1 12 2Zm0 4.7a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Z',
};

const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d={ICONS[name]} /></svg>
);

export default function Footer({ t, onGo }) {
  const f = t.footer;
  const jump = (id) => (e) => { e.preventDefault(); onGo(id); };
  return (
    <footer id="contact" className="footer dark">
      <Swell />
      <div className="wrap footer-main">
        <div className="footer-brand">
          <a href="#home" onClick={jump('home')} aria-label="Nexora Tech Solutions"><Brand /></a>
          <p>{t.hero.sub}</p>
          <div className="socials">
            {[['linkedin', 'LinkedIn'], ['instagram', 'Instagram'], ['facebook', 'Facebook']].map(([id, name]) => (
              <a key={id} href={LINKS[id]} target="_blank" rel="noreferrer" aria-label={name} title={name}><Icon name={id} /></a>
            ))}
          </div>
        </div>
        <nav className="footer-col" aria-labelledby="footer-links">
          <h2 id="footer-links">{f.links}</h2>
          {['about', 'projects', 'why', 'quote'].map((id) => <a key={id} href={`#${id}`} onClick={jump(id)}>{t.nav[id]}</a>)}
        </nav>
        <nav className="footer-col" aria-labelledby="footer-services">
          <h2 id="footer-services">{t.nav.services}</h2>
          {t.services.items.map((item) => <a key={item.name} href="#services" onClick={jump('services')}>{item.name}</a>)}
        </nav>
        <div className="footer-col footer-contact">
          <h2>{t.contact.title}</h2>
          <div className="contact-person">
            <strong>{t.contact.esraaName}</strong>
            <span>{t.contact.esraaRole}</span>
            <a href={LINKS.esraaWhatsApp} target="_blank" rel="noreferrer" aria-label={`${t.contact.phone} ${t.contact.esraaName} ${LINKS.esraaPhone}`}><Icon name="phone" /><span dir="ltr">{LINKS.esraaPhone}</span></a>
          </div>
          <div className="contact-person">
            <strong>{t.contact.aishaName}</strong>
            <span>{t.contact.aishaRole}</span>
            <a href={LINKS.aishaWhatsApp} target="_blank" rel="noreferrer" aria-label={`${t.contact.phone} ${t.contact.aishaName} ${LINKS.aishaPhone}`}><Icon name="phone" /><span dir="ltr">{LINKS.aishaPhone}</span></a>
          </div>
          <a href={`mailto:${LINKS.email}`}><Icon name="email" /><span dir="ltr">{LINKS.email}</span></a>
          <p><Icon name="place" />{f.place}</p>
        </div>
      </div>
      <div className="wrap">
        <div className="footer-row">
          <p>© {new Date().getFullYear()} Nexora Tech Solutions. {f.rights}</p>
          <a href="#home" onClick={jump('home')}>{f.top}</a>
        </div>
      </div>
    </footer>
  );
}
