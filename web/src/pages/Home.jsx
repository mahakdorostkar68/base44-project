import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import Reveal from '../components/Reveal';
import ProductCard from '../components/ProductCard';
import Newsletter from '../components/Newsletter';
import {
  IconArrowLeft, IconArrowRight, IconDiamond, IconGift, IconHeart, IconInstagram, IconLeaf,
  IconReturn, IconShield, IconSparkle, IconTruck,
} from '../components/Icons';
import { benefits, values, testimonials, instagramImages } from '../lib/content';

const BENEFIT_ICONS = { diamond: IconDiamond, truck: IconTruck, gift: IconGift, return: IconReturn };
const VALUE_ICONS = { leaf: IconLeaf, shield: IconShield, sparkle: IconSparkle, heart: IconHeart };

function Testimonials() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(3);
  const trackRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const sync = () => setVisible(mq.matches ? 1 : 3);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - visible);
  const go = (next) => setIndex(Math.min(Math.max(next, 0), maxIndex));

  useEffect(() => { setIndex((i) => Math.min(i, maxIndex)); }, [maxIndex]);

  return (
    <section className="section section--cream">
      <div className="container">
        <div className="section-head">
          <div className="section-head__copy">
            <span className="eyebrow">Words from our clients</span>
            <h2 className="h2">Loved by Thousands</h2>
          </div>
          <div className="testi__nav">
            <button type="button" className="btn btn--outline btn--sm" aria-label="Previous testimonial" onClick={() => go(index - 1)} disabled={index === 0}>
              <IconArrowLeft style={{ width: 13, height: 13 }} />
            </button>
            <button type="button" className="btn btn--outline btn--sm" aria-label="Next testimonial" onClick={() => go(index + 1)} disabled={index === maxIndex}>
              <IconArrowRight style={{ width: 13, height: 13 }} />
            </button>
          </div>
        </div>

        <div className="testi">
          <div className="testi__viewport">
            <div
              className="testi__track"
              ref={trackRef}
              style={{ transform: `translateX(-${index * (100 / visible)}%)` }}
            >
              {testimonials.map((t) => (
                <div className="testi__slide" key={t.name}>
                  <div className="testi__card">
                    <span className="stars" aria-label="5 out of 5 stars">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <svg key={n} className="on" viewBox="0 0 24 24"><path d="M12 3.6l2.5 5.5 6 .7-4.4 4.1 1.2 5.9L12 16.9l-5.3 2.9 1.2-5.9L3.5 9.8l6-.7z" /></svg>
                      ))}
                    </span>
                    <p className="testi__quote">“{t.body}”</p>
                    <div className="testi__who">
                      <span className="testi__avatar">{t.initials}</span>
                      <div>
                        <p className="testi__name">{t.name}</p>
                        <p className="testi__meta">{t.location}</p>
                      </div>
                    </div>
                    <span className="testi__verified">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4.5 12.5l5 5 10-11" /></svg>
                      Verified purchase
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="testi__dots" style={{ marginTop: 26 }}>
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                type="button"
                key={i}
                className={`testi__dot ${i === index ? 'is-on' : ''}`}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.categories().then(setCategories).catch(() => {});
    api.products({ sort: 'best' }).then((rows) => setProducts(rows.slice(0, 8))).catch(() => {});
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero__media">
          <img src="/images/hero.jpg" alt="A woman wearing delicate gold jewelry from the Aurelia collection" />
        </div>
        <div className="hero__scrim" />
        <div className="container hero__content">
          <div className="hero__copy">
            <span className="eyebrow">The new collection</span>
            <h1 className="display">Jewelry<br />That Tells<br />Your Story</h1>
            <p className="hero__sub">Timeless designs for your most precious moments.</p>
            <div className="hero__actions">
              <Link to="/shop" className="btn btn--gold">Shop collection</Link>
              <Link to="/about" className="link-arrow">Discover our story</Link>
            </div>
          </div>
        </div>
        <p className="hero__script">
          “There is always<br />one piece you<br />never take off.”
        </p>
      </section>

      <section className="benefits">
        <div className="container benefits__grid">
          {benefits.map((b) => {
            const Icon = BENEFIT_ICONS[b.icon];
            return (
              <div className="benefit" key={b.title}>
                <Icon />
                <div>
                  <p className="benefit__title">{b.title}</p>
                  <p className="benefit__sub">{b.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">Shop by category</span>
            <h2 className="h2">Find Your Perfect Piece</h2>
            <p className="lead" style={{ fontSize: 15 }}>Explore our carefully curated collections.</p>
          </Reveal>

          <div className="cats">
            {categories.map((c, i) => (
              <Reveal as={Link} to={`/collections/${c.slug}`} className="cat" key={c.slug} delay={Math.min(i, 4)}>
                <span className="cat__ring">
                  <img src={c.image} alt={`${c.name} collection`} loading="lazy" />
                </span>
                <span>
                  <span className="cat__name" style={{ display: 'block' }}>{c.name}</span>
                  {c.tagline && <span className="cat__tagline">{c.tagline}</span>}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">Our most loved pieces</span>
              <h2 className="h2">Bestsellers</h2>
              <p className="lead" style={{ fontSize: 15 }}>Timeless favorites, chosen with love.</p>
            </div>
            <Link to="/shop?sort=best" className="link-arrow">View all</Link>
          </Reveal>

          <div className="pgrid pgrid--offset">
            {products.length === 0
              ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="skeleton" style={{ aspectRatio: '1 / 1.25' }} />
              ))
              : products.map((p, i) => (
                <Reveal key={p.slug} delay={i % 4}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container promo">
          <Reveal as={Link} to="/collections/wedding" className="promo__panel">
            <img src="/images/promo-wedding.jpg" alt="Gold wedding bands resting on pale stone" loading="lazy" />
            <div className="promo__copy">
              <span className="eyebrow">Wedding</span>
              <h3>Crafted for Life’s<br />Special Moments</h3>
              <p>Discover jewelry designed to become part of your story.</p>
              <span className="link-arrow" style={{ color: 'var(--ivory)', alignSelf: 'flex-start' }}>
                Explore wedding <IconArrowRight />
              </span>
            </div>
          </Reveal>
          <Reveal as={Link} to="/collections/gifts" className="promo__panel" delay={1}>
            <img src="/images/promo-gift.jpg" alt="A delicate gold necklace beside a gift box" loading="lazy" />
            <div className="promo__copy">
              <span className="eyebrow">Gifting</span>
              <h3>A Gift That<br />Lasts Forever</h3>
              <p>Wrapped in ivory, tied by hand, kept for a lifetime.</p>
              <span className="link-arrow" style={{ color: 'var(--ivory)', alignSelf: 'flex-start' }}>
                Shop gifts <IconArrowRight />
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight" style={{ background: 'var(--white)', borderBlock: '1px solid var(--line-soft)' }}>
        <div className="container values">
          {values.map((v) => {
            const Icon = VALUE_ICONS[v.icon];
            return (
              <Reveal className="value" key={v.title}>
                <Icon />
                <h4>{v.title}</h4>
                <p>{v.text}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section" id="craftsmanship">
        <div className="container story">
          <Reveal className="story__copy">
            <span className="eyebrow">Our story</span>
            <h2 className="h2">A Legacy of Grace<br />and Craftsmanship</h2>
            <p>
              At Aurelia, we believe jewelry is more than an accessory. It is a symbol of love,
              confidence, and the moments that matter most. Each piece is thoughtfully designed and
              carefully crafted to be cherished forever.
            </p>
            <Link to="/about" className="btn btn--outline">Our story</Link>
            <p className="story__sign">— The Aurelia Atelier, Antwerp</p>
          </Reveal>
          <Reveal className="story__media" delay={1}>
            <img src="/images/story-craft.jpg" alt="Detail of a gold necklace worn close to the collarbone" loading="lazy" />
            <span className="story__seal">
              <span>Aurelia<br />Est. 1998<br />Antwerp</span>
            </span>
          </Reveal>
        </div>
      </section>

      <Testimonials />

      <section className="section">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">@aurelia.jewelry</span>
            <h2 className="h2">Join Our Shining Community</h2>
            <p className="lead" style={{ fontSize: 15 }}>Discover how our community styles their favorite pieces.</p>
          </Reveal>
          <div className="insta">
            {instagramImages.map((src, i) => (
              <a key={src} href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="View Aurelia on Instagram">
                <img src={src} alt="Aurelia jewelry styled by our community" loading="lazy" />
                <span className="insta__icon"><IconInstagram /></span>
              </a>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 34 }}>
            <a className="link-arrow" href="https://instagram.com" target="_blank" rel="noreferrer">
              View us on Instagram <IconArrowRight />
            </a>
          </div>
        </div>
      </section>

      <section className="newsletter">
        <div className="container">
          <div className="newsletter__grid">
            <div className="newsletter__copy">
              <span className="eyebrow">Aurelia letters</span>
              <h2 className="h2">Get Exclusive Offers</h2>
              <p>
                Subscribe and be the first to know about new collections, exclusive offers,
                and timeless inspiration.
              </p>
              <Newsletter />
              <p className="form-note">By subscribing you agree to our privacy policy. Unsubscribe at any time.</p>
            </div>
            <div className="newsletter__media">
              <img src="/images/gift-box.jpg" alt="An ivory gift box tied with champagne ribbon" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
