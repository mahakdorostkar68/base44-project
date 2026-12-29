import { Link, useParams } from 'react-router-dom';
import { policies, sizeGuide } from '../lib/content';
import NotFound from './NotFound';

export default function Policy() {
  const { slug } = useParams();
  const policy = policies[slug];

  if (slug === 'size-guide') {
    return (
      <div className="container" style={{ paddingBlock: 'clamp(32px, 4vw, 56px) clamp(56px, 8vw, 100px)' }}>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span>/</span><span style={{ color: 'var(--ink)' }}>Size guide</span>
        </nav>
        <div className="prose">
          <span className="eyebrow">Client care</span>
          <h1 className="h2" style={{ margin: '12px 0 18px' }}>Size Guide</h1>
          <p>Measure the inner diameter of a ring that already fits you well, then match it below. If you fall between sizes, choose the larger — our atelier can resize once, free of charge, within 60 days.</p>
          <h3>Rings</h3>
          <table>
            <tbody>
              {sizeGuide.rings.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (i === 0 ? <th key={cell} style={{ width: '34%' }}>{cell}</th> : <td key={`${cell}-${i}`}>{cell}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
          <h3>Chain lengths</h3>
          <table>
            <tbody>
              {sizeGuide.chains.map(([len, desc]) => (
                <tr key={len}><th style={{ width: '20%' }}>{len}</th><td>{desc}</td></tr>
              ))}
            </tbody>
          </table>
          <p style={{ marginTop: 24 }}>
            Still unsure? Write to <a href="mailto:care@aurelia.com" style={{ textDecoration: 'underline' }}>care@aurelia.com</a> and we will help you choose.
          </p>
        </div>
      </div>
    );
  }

  if (!policy) return <NotFound />;

  return (
    <div className="container" style={{ paddingBlock: 'clamp(32px, 4vw, 56px) clamp(56px, 8vw, 100px)' }}>
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span>/</span><span style={{ color: 'var(--ink)' }}>{policy.title}</span>
      </nav>
      <div className="prose">
        <span className="eyebrow">Client care</span>
        <h1 className="h2" style={{ margin: '12px 0 14px' }}>{policy.title}</h1>
        <p>{policy.intro}</p>
        {policy.sections.map((section) => (
          <section key={section.h}>
            <h3>{section.h}</h3>
            <ul>
              {section.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        ))}
        <p style={{ marginTop: 30 }}>
          Questions? <Link to="/contact" style={{ textDecoration: 'underline' }}>Contact client care</Link>.
        </p>
      </div>
    </div>
  );
}
