import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Mail,
  MapPin,
  Maximize,
  MessageSquare,
  Phone,
  X,
} from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import MapPreview from '../components/MapPreview';
import FloorPlan from '../components/FloorPlan';
import Reveal from '../components/Reveal';
import { getPropertyBySlug, getSimilarProperties } from '../data/properties';
import { areaLabel, bathroomLabel, bedroomLabel, formatAED, priceSuffix } from '../lib/format';
import { useWishlist } from '../lib/wishlist';

function Gallery({
  images,
  index,
  onChange,
  onExpand,
}: {
  images: string[];
  index: number;
  onChange: (index: number) => void;
  onExpand: () => void;
}) {
  const step = (direction: number) => onChange((index + direction + images.length) % images.length);

  return (
    <div>
      <div className="group relative overflow-hidden rounded-xl border border-line bg-ivory">
        <img
          key={images[index]}
          src={images[index]}
          alt="Property photograph"
          className="aspect-[16/10] w-full object-cover animate-fade-in"
        />
        <div className="absolute inset-x-3 top-3 flex items-center justify-between">
          <span className="rounded bg-navy-deep/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur">
            {index + 1} / {images.length}
          </span>
          <button
            type="button"
            onClick={onExpand}
            aria-label="View gallery fullscreen"
            className="grid h-8 w-8 place-items-center rounded-full border border-white/30 bg-navy-deep/45 text-white backdrop-blur transition-colors hover:bg-navy-deep/70"
          >
            <Expand className="h-3.5 w-3.5" strokeWidth={1.6} />
          </button>
        </div>
        <div className="absolute inset-x-3 bottom-3 flex justify-between">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous photograph"
            className="grid h-8 w-8 place-items-center rounded-full border border-white/30 bg-navy-deep/45 text-white backdrop-blur transition-colors hover:bg-navy-deep/70"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next photograph"
            className="grid h-8 w-8 place-items-center rounded-full border border-white/30 bg-navy-deep/45 text-white backdrop-blur transition-colors hover:bg-navy-deep/70"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      <div className="mt-2.5 grid grid-cols-4 gap-2">
        {images.map((image, imageIndex) => (
          <button
            key={image + imageIndex}
            type="button"
            onClick={() => onChange(imageIndex)}
            aria-label={`Show photograph ${imageIndex + 1}`}
            aria-pressed={imageIndex === index}
            className={`overflow-hidden rounded-md border-2 transition-all duration-300 ${
              imageIndex === index ? 'border-gold' : 'border-transparent opacity-65 hover:opacity-100'
            }`}
          >
            <img src={image} alt="" className="aspect-[4/3] w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

function Lightbox({
  images,
  index,
  onChange,
  onClose,
}: {
  images: string[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const step = (direction: number) => onChange((index + direction + images.length) % images.length);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [index, onChange, onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-deep/95 p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Property gallery"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close gallery"
        className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
      >
        <X className="h-4 w-4" strokeWidth={1.6} />
      </button>
      <button
        type="button"
        onClick={() => step(-1)}
        aria-label="Previous photograph"
        className="absolute left-3 grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 sm:left-6"
      >
        <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
      </button>
      <img
        key={images[index]}
        src={images[index]}
        alt="Property photograph enlarged"
        className="max-h-[85vh] w-auto max-w-full rounded-lg object-contain animate-fade-in"
      />
      <button
        type="button"
        onClick={() => step(1)}
        aria-label="Next photograph"
        className="absolute right-3 grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 sm:right-6"
      >
        <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
      </button>
      <p className="absolute bottom-5 text-[11px] uppercase tracking-[0.18em] text-white/50">
        {index + 1} / {images.length}
      </p>
    </div>
  );
}

export default function PropertyDetail() {
  const { slug = '' } = useParams();
  const property = getPropertyBySlug(slug);
  const { has, toggle } = useWishlist();
  const [imageIndex, setImageIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setImageIndex(0);
    setSent(false);
    setError('');
    setMessage('');
  }, [slug]);

  if (!property) {
    return (
      <section className="shell flex min-h-[70vh] flex-col items-center justify-center pt-28 text-center">
        <p className="eyebrow text-gold">Not found</p>
        <h1 className="mt-4 text-[30px] font-medium tracking-[-0.02em] text-navy">
          This property is no longer listed
        </h1>
        <p className="mt-3 max-w-[380px] text-[13px] leading-relaxed text-muted">
          It may have been sold or withdrawn. Browse the current portfolio to see what is available
          today.
        </p>
        <Link to="/properties" className="btn-navy mt-6">
          View the portfolio
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
        </Link>
      </section>
    );
  }

  const similar = getSimilarProperties(property);
  const saved = has(property.id);

  const focusForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const input = formRef.current?.querySelector<HTMLInputElement>('input');
    window.setTimeout(() => input?.focus({ preventScroll: true }), 400);
  };

  const scheduleViewing = () => {
    setMessage(`I would like to schedule a viewing of ${property.title} (${property.reference}).`);
    focusForm();
  };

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
    <>
      <div className="shell pt-24 sm:pt-28">
        <nav className="flex flex-wrap items-center gap-2 text-[11px] text-muted" aria-label="Breadcrumb">
          <Link to="/" className="transition-colors hover:text-navy">
            Home
          </Link>
          <span className="text-line">/</span>
          <Link to="/properties" className="transition-colors hover:text-navy">
            Properties
          </Link>
          <span className="text-line">/</span>
          <span className="text-navy">{property.title}</span>
        </nav>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-gold">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.8} />
              {property.location}
            </p>
            <h1 className="mt-2 text-[28px] font-medium leading-tight tracking-[-0.03em] text-navy sm:text-[36px]">
              {property.title}
            </h1>
            <p className="mt-2 text-[12.5px] text-muted">
              {property.community} · Ref {property.reference}
            </p>
          </div>

          <div className="flex items-end gap-5">
            <div className="text-right">
              <p className="flex items-baseline justify-end gap-1.5 text-[24px] font-semibold tracking-[-0.02em] text-navy-deep">
                {formatAED(property.price)}
                {priceSuffix(property) ? (
                  <span className="text-[12px] font-normal text-muted">{priceSuffix(property)}</span>
                ) : null}
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted">
                {property.status}
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggle(property.id)}
              aria-pressed={saved}
              aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-navy transition-colors hover:border-navy/25"
            >
              <Heart
                className={`h-4 w-4 ${saved ? 'fill-gold text-gold' : ''}`}
                strokeWidth={1.6}
              />
            </button>
          </div>
        </div>
      </div>

      <section className="shell mt-7 pb-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_352px] lg:gap-12">
          <div className="min-w-0">
            <Gallery
              images={property.gallery}
              index={imageIndex}
              onChange={setImageIndex}
              onExpand={() => setLightbox(true)}
            />

            <div className="mt-9 grid grid-cols-3 divide-x divide-line rounded-card border border-line bg-white">
              {[
                { icon: BedDouble, label: bedroomLabel(property.bedrooms) },
                { icon: Bath, label: bathroomLabel(property.bathrooms) },
                { icon: Maximize, label: areaLabel(property.areaSqft) },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-center gap-2 px-2 py-4">
                  <item.icon className="h-4 w-4 text-gold" strokeWidth={1.5} />
                  <span className="text-[12px] font-medium text-navy">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <h2 className="text-[19px] font-medium tracking-[-0.02em] text-navy">About this property</h2>
              <p className="mt-3 text-[13.5px] leading-[1.85] text-ink/75">{property.description}</p>
            </div>

            <div className="mt-9">
              <h2 className="text-[19px] font-medium tracking-[-0.02em] text-navy">Key features</h2>
              <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                {property.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-[12.5px] text-ink/75">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={2} />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9">
              <h2 className="text-[19px] font-medium tracking-[-0.02em] text-navy">Amenities</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {property.amenities.map((amenity) => (
                  <span
                    key={amenity}
                    className="rounded-md border border-line bg-ivory px-3 py-1.5 text-[11.5px] text-ink/75"
                  >
                    {amenity}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-9">
              <h2 className="text-[19px] font-medium tracking-[-0.02em] text-navy">Specifications</h2>
              <dl className="mt-4 grid grid-cols-1 overflow-hidden rounded-card border border-line sm:grid-cols-2">
                {property.specs.map((spec, index) => (
                  <div
                    key={spec.label}
                    className={`flex items-center justify-between gap-4 border-line px-4 py-3 ${
                      index < property.specs.length - 1 ? 'border-b' : ''
                    } ${index % 2 === 0 ? 'sm:border-r' : ''} ${
                      index >= property.specs.length - 2 ? 'sm:border-b-0' : ''
                    }`}
                  >
                    <dt className="text-[11px] uppercase tracking-[0.12em] text-muted">{spec.label}</dt>
                    <dd className="text-[12.5px] font-medium text-navy">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-9">
              <h2 className="text-[19px] font-medium tracking-[-0.02em] text-navy">Floor plan</h2>
              <p className="mt-2 text-[12px] text-muted">
                Illustrative plan · dimensions to be verified on viewing.
              </p>
              <FloorPlan className="mt-4 aspect-[420/300]" />
            </div>

            <div id="location" className="mt-9 scroll-mt-24">
              <h2 className="text-[19px] font-medium tracking-[-0.02em] text-navy">Location</h2>
              <p className="mt-2 text-[12px] text-muted">{property.community}</p>
              <MapPreview
                pin={property.pin}
                controls
                label={property.location}
                className="mt-4 h-[300px]"
              />
            </div>
          </div>

          {/* sticky inquiry panel */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-card border border-line bg-white p-5 shadow-card">
              <div className="flex items-baseline justify-between">
                <p className="text-[19px] font-semibold tracking-[-0.02em] text-navy-deep">
                  {formatAED(property.price)}
                </p>
                <span className="rounded-[4px] bg-ivory px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-muted">
                  {property.status}
                </span>
              </div>
              <p className="mt-1 text-[11.5px] text-muted">
                {priceSuffix(property) ? `Per year · ${property.community}` : property.community}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <button type="button" onClick={focusForm} className="btn-navy w-full">
                  <MessageSquare className="h-3.5 w-3.5" strokeWidth={1.7} />
                  Contact Agent
                </button>
                <button type="button" onClick={scheduleViewing} className="btn-ghost w-full">
                  <CalendarDays className="h-3.5 w-3.5" strokeWidth={1.7} />
                  Viewing
                </button>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-lg border border-line bg-ivory/70 p-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-navy text-[11px] font-medium text-white">
                  AK
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-medium text-navy">Amira Khalid</p>
                  <p className="text-[10.5px] text-muted">Senior Investment Advisor</p>
                </div>
                <div className="flex gap-1">
                  <a
                    href="tel:+97140000000"
                    aria-label="Call the advisor"
                    className="grid h-7 w-7 place-items-center rounded-full border border-line bg-white text-navy transition-colors hover:border-navy/25"
                  >
                    <Phone className="h-3 w-3" strokeWidth={1.7} />
                  </a>
                  <a
                    href="mailto:advisory@brightnexa.ai"
                    aria-label="Email the advisor"
                    className="grid h-7 w-7 place-items-center rounded-full border border-line bg-white text-navy transition-colors hover:border-navy/25"
                  >
                    <Mail className="h-3 w-3" strokeWidth={1.7} />
                  </a>
                </div>
              </div>

              <div className="mt-5 border-t border-line pt-4">
                {sent ? (
                  <div className="py-4 text-center">
                    <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-gold/15 text-gold">
                      <Check className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <p className="mt-3 text-[13.5px] font-medium text-navy">Enquiry received</p>
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">
                      Amira will reply within one business day with viewing times for{' '}
                      {property.title}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-3 text-[11.5px] font-medium text-navy underline decoration-line underline-offset-4 transition-colors hover:text-gold"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={submit} noValidate>
                    <p className="text-[13px] font-medium text-navy">Request information</p>
                    <div className="mt-3 space-y-2.5">
                      <div>
                        <label htmlFor="detail-name" className="sr-only">
                          Full name
                        </label>
                        <input
                          id="detail-name"
                          className="field"
                          placeholder="Full name *"
                          value={name}
                          onChange={(event) => setName(event.target.value)}
                          autoComplete="name"
                        />
                      </div>
                      <div>
                        <label htmlFor="detail-email" className="sr-only">
                          Email
                        </label>
                        <input
                          id="detail-email"
                          type="email"
                          className="field"
                          placeholder="Email *"
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          autoComplete="email"
                        />
                      </div>
                      <div>
                        <label htmlFor="detail-phone" className="sr-only">
                          Phone
                        </label>
                        <input
                          id="detail-phone"
                          className="field"
                          placeholder="Phone number"
                          value={phone}
                          onChange={(event) => setPhone(event.target.value)}
                          autoComplete="tel"
                        />
                      </div>
                      <div>
                        <label htmlFor="detail-message" className="sr-only">
                          Message
                        </label>
                        <textarea
                          id="detail-message"
                          rows={3}
                          className="field resize-none"
                          placeholder="Message *"
                          value={message}
                          onChange={(event) => setMessage(event.target.value)}
                        />
                      </div>
                    </div>
                    {error ? <p className="mt-2 text-[11.5px] text-[#B4483C]">{error}</p> : null}
                    <button type="submit" className="btn-navy mt-3 w-full">
                      Submit Inquiry
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </button>
                    <p className="mt-2 text-center text-[10px] text-muted">
                      By submitting you agree to be contacted about this property.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-14 border-t border-line pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[22px] font-medium tracking-[-0.025em] text-navy">Similar properties</h2>
            <Link to="/properties" className="link-arrow">
              View all properties
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((item, index) => (
              <Reveal key={item.id} delay={index * 70}>
                <PropertyCard property={item} className="h-full" />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-line pt-5">
          <Link to="/properties" className="link-arrow">
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
            All properties
          </Link>
          <p className="text-[11px] text-muted">Prices in AED · verified weekly</p>
        </div>
      </section>

      {lightbox ? (
        <Lightbox
          images={property.gallery}
          index={imageIndex}
          onChange={setImageIndex}
          onClose={() => setLightbox(false)}
        />
      ) : null}
    </>
  );
}
