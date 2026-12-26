import { useState } from 'react';
import { LINKS, SERVICE_VALUES } from '../content';
import { useReveal } from '../lib/motion';
import { Button, Swell } from './Shared';

const EMPTY = { name: '', email: '', details: '' };

export default function Quote({ t, service, onService }) {
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');
  const panel = useReveal();
  const q = t.quote;

  const change = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setStatus('');
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${LINKS.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          service,
          details: form.details,
          _subject: `Project Inquiry from ${form.name}`,
          _captcha: 'false',
          _template: 'table',
        }),
      });
      const result = await response.json();
      if (!response.ok || (result.success !== 'true' && result.success !== true)) throw new Error('Form submission failed');
      setStatus('success');
      setForm(EMPTY);
      onService(SERVICE_VALUES[0]);
    } catch {
      setStatus('error');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="quote" className="quote">
      <Swell />
      <div className="wrap quote-grid">
        <div className="quote-head">
          <h2>{q.title}</h2>
          <p>{q.text}</p>
        </div>
        <form className="form" onSubmit={submit} ref={panel}>
          <label className="field">
            <span>{q.nameLabel}</span>
            <input type="text" name="name" autoComplete="name" required value={form.name} onChange={change} placeholder={q.namePlaceholder} />
          </label>
          <label className="field">
            <span>{q.emailLabel}</span>
            <input type="email" name="email" autoComplete="email" required value={form.email} onChange={change} placeholder="name@company.com" dir="ltr" />
          </label>
          <label className="field field-wide field-select">
            <span>{q.serviceLabel}</span>
            <select name="service" value={service} onChange={(e) => onService(e.target.value)}>
              {SERVICE_VALUES.map((value, i) => <option key={value} value={value}>{q.services[i]}</option>)}
            </select>
          </label>
          <label className="field field-wide">
            <span>{q.detailsLabel}</span>
            <textarea name="details" rows={5} required value={form.details} onChange={change} placeholder={q.detailsPlaceholder} />
          </label>
          <div className="form-end">
            <Button as="button" type="submit" kind="solid" disabled={sending} data-sending={sending || undefined}>{sending ? q.sending : q.submit}</Button>
            <p role="status" className="form-status" data-status={status || undefined}>{status && q[status]}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
