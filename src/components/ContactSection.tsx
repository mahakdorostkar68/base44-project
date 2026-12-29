import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import Select from './ui/Select';
import Reveal from './Reveal';

const interests = [
  { value: 'purchase', label: 'Property purchase' },
  { value: 'rental', label: 'Rental search' },
  { value: 'portfolio', label: 'Portfolio review' },
  { value: 'tour', label: 'Book a 3D tour' },
];

const details = [
  { icon: Phone, label: 'Advisory line', value: '+971 4 000 0000', href: 'tel:+97140000000' },
  { icon: Mail, label: 'Email', value: 'advisory@brightnexa.ai', href: 'mailto:advisory@brightnexa.ai' },
  { icon: MapPin, label: 'Office', value: 'Level 24, Marina Plaza, Dubai Marina' },
  { icon: Clock, label: 'Hours', value: 'Sunday – Thursday, 9:00 – 18:00 GST' },
];

export default function ContactSection() {
  const [interest, setInterest] = useState('purchase');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please add your name, email and a short message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <section id="contact" className="scroll-mt-24 border-t border-line/70 bg-ivory py-16 sm:py-20">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-[3px] w-5 bg-gold" />
              <span className="eyebrow text-navy/65">Private Consultation</span>
            </div>
            <h2 className="mt-5 max-w-[440px] text-[26px] font-medium leading-[1.2] tracking-[-0.025em] text-navy sm:text-[32px]">
              Speak with an investment advisor.
            </h2>
            <p className="mt-4 max-w-[420px] text-[13.5px] leading-[1.8] text-ink/70">
              Tell us what you are looking for — a first home, a yield asset or a full portfolio
              review. We reply with a shortlist, comparable evidence and a viewing schedule.
            </p>

            <dl className="mt-8 space-y-5">
              {details.map((detail) => (
                <div key={detail.label} className="flex gap-3.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line bg-white text-navy">
                    <detail.icon className="h-4 w-4" strokeWidth={1.4} />
                  </span>
                  <div>
                    <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                      {detail.label}
                    </dt>
                    <dd className="mt-1 text-[13px] text-navy">
                      {detail.href ? (
                        <a href={detail.href} className="transition-colors hover:text-gold">
                          {detail.value}
                        </a>
                      ) : (
                        detail.value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-card border border-line bg-white p-6 shadow-card sm:p-8">
              {sent ? (
                <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-gold/15 text-gold">
                    <Check className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-[18px] font-medium text-navy">Thank you, {name.split(' ')[0]}.</h3>
                  <p className="mt-2 max-w-[300px] text-[13px] leading-relaxed text-muted">
                    An advisor will reply within one business day with a shortlist matched to your
                    brief.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="btn-ghost mt-6"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <p className="text-[15px] font-medium text-navy">Request a consultation</p>
                  <p className="mt-1 text-[12px] text-muted">Fields marked with * are required.</p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="field-label">
                        Full name *
                      </label>
                      <input
                        id="contact-name"
                        className="field"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Your full name"
                        autoComplete="name"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="field-label">
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        className="field"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@company.com"
                        autoComplete="email"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="field-label">
                        Phone
                      </label>
                      <input
                        id="contact-phone"
                        className="field"
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        placeholder="+971"
                        autoComplete="tel"
                      />
                    </div>
                    <div>
                      <span className="field-label">Interest</span>
                      <Select
                        value={interest}
                        options={interests}
                        onChange={setInterest}
                        compact
                        className="rounded-[10px] border border-line"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label htmlFor="contact-message" className="field-label">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      className="field resize-none"
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder="Tell us about your budget, preferred areas and timeline."
                    />
                  </div>

                  {error ? <p className="mt-3 text-[12px] text-[#B4483C]">{error}</p> : null}

                  <button type="submit" className="btn-navy mt-5 w-full">
                    Submit Enquiry
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </button>
                  <p className="mt-3 text-center text-[10.5px] leading-relaxed text-muted">
                    Your details are used only to answer this enquiry.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
