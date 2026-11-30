import { useState, type FormEvent } from "react";

/** Kontaktformular. I skitsen sendes intet. På det rigtige site: en serverfunktion med spamfilter (fx Cloudflare Turnstile). */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  return (
    <form onSubmit={submit} style={{ maxWidth: 520 }}>
      <label htmlFor="f-n">Navn<input id="f-n" required /></label>
      <label htmlFor="f-e">E-mail<input id="f-e" type="email" required /></label>
      <label htmlFor="f-h">Emne
        <select id="f-h"><option>Jeg vil prøve at skyde</option><option>Medlemskab</option><option>Andet</option></select>
      </label>
      <label htmlFor="f-m">Besked<textarea id="f-m" rows={4} /></label>
      <button className="btn" type="submit" style={{ justifySelf: "start" }}>Send</button>
      {sent && <p className="note">Dette er en skitse, så intet blev sendt. På det rigtige site går beskeden til den rette i bestyrelsen ud fra emnet.</p>}
    </form>
  );
}
