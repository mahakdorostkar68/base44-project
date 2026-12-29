import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { values } from '../lib/content';
import { IconArrowRight, IconDiamond, IconHeart, IconLeaf, IconShield, IconSparkle } from '../components/Icons';

const VALUE_ICONS = { leaf: IconLeaf, shield: IconShield, sparkle: IconSparkle, heart: IconHeart };

export default function About() {
  return (
    <>
      <section className="about-hero">
        <img src="/images/about-hero.jpg" alt="Aurelia fine jewelry" />
        <div className="about-hero__copy">
          <span className="eyebrow">Since 1998 · Antwerp</span>
          <h1 className="display" style={{ fontSize: 'clamp(38px, 5.4vw, 72px)', marginTop: 14 }}>
            A Legacy of Grace<br />and Craftsmanship
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container story">
          <Reveal className="story__copy">
            <span className="eyebrow">Our story</span>
            <h2 className="h2">Made slowly,<br />by eleven pairs of hands</h2>
            <p>
              At Aurelia, we believe jewelry is more than an accessory. It is a symbol of love,
              confidence, and the moments that matter most. Each piece is thoughtfully designed and
              carefully crafted to be cherished forever.
            </p>
            <p style={{ marginTop: 18 }}>
              We began in a single Antwerp workshop with a bench, a loupe and a stubborn belief that
              fine jewelry should be quiet. Twenty-eight years later, the bench is still there — and
              so is the belief.
            </p>
            <Link to="/shop" className="btn btn--outline">Explore the collection</Link>
          </Reveal>
          <Reveal className="story__media" delay={1}>
            <img src="/images/editorial-2.jpg" alt="Gold rings resting on stone" loading="lazy" />
            <span className="story__seal"><span>Aurelia<br />Est. 1998<br />Antwerp</span></span>
          </Reveal>
        </div>
      </section>

      <section className="section section--cream" id="craftsmanship">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">Craftsmanship</span>
            <h2 className="h2">Eleven hands, one ring</h2>
            <p className="lead" style={{ fontSize: 15, maxWidth: 560 }}>
              From wax model to final polish, every solitaire passes through eleven stages. Nothing
              is rushed, and nothing leaves the atelier until it is right.
            </p>
          </Reveal>
          <div className="values" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
            {[
              ['01', 'Wax & proportion', 'The first version is always wax — warm, forgiving, and a fraction too large.'],
              ['02', 'Stone selection', 'Each diamond is chosen for its setting, held to the window, turned a quarter turn.'],
              ['03', 'Setting & polish', 'Claws are tightened by hand under a loupe, then finished on soft calico.'],
            ].map(([n, title, text]) => (
              <Reveal className="value" key={n} style={{ textAlign: 'left' }}>
                <p className="eyebrow eyebrow--gold">{n}</p>
                <h4 style={{ marginTop: 10, fontSize: 13 }}>{title}</h4>
                <p style={{ marginTop: 8, lineHeight: 1.75 }}>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">What we stand for</span>
            <h2 className="h2">Four quiet commitments</h2>
          </Reveal>
          <div className="values">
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
        </div>
      </section>

      <section className="section section--cream" id="sustainability">
        <div className="container story">
          <Reveal className="story__media">
            <img src="/images/editorial-3.jpg" alt="Gold hoops on marble" loading="lazy" />
          </Reveal>
          <Reveal className="story__copy" delay={1}>
            <span className="eyebrow">Sustainability</span>
            <h2 className="h2">A brighter tomorrow,<br />one gram at a time</h2>
            <p>
              All of our gold is recycled and fully traceable, refined within Europe. Our diamonds are
              lab-grown or certified under the Kimberley Process, and our pearls are sourced from two
              family farms we have worked with for over a decade.
            </p>
            <p style={{ marginTop: 18 }}>
              Our boxes are made from FSC-certified paper, printed with vegetable inks, and designed to
              be kept rather than thrown away.
            </p>
            <Link to="/journal" className="link-arrow" style={{ marginTop: 26 }}>
              Read the journal <IconArrowRight />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight" style={{ background: 'var(--white)', borderTop: '1px solid var(--line-soft)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <IconDiamond style={{ width: 30, height: 30, margin: '0 auto 18px', color: 'var(--gold-deep)' }} />
          <h2 className="h2" style={{ marginBottom: 20 }}>Begin your own story</h2>
          <Link to="/shop" className="btn btn--gold">Shop the collection</Link>
        </div>
      </section>
    </>
  );
}
