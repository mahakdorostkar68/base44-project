import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../lib/api';
import ProductBrowser from '../components/ProductBrowser';
import NotFound from './NotFound';

export default function Collection() {
  const { slug } = useParams();
  const [category, setCategory] = useState(undefined);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    setCategory(undefined);
    setMissing(false);
    api.categories()
      .then((rows) => {
        const found = rows.find((c) => c.slug === slug);
        if (found) setCategory(found);
        else setMissing(true);
      })
      .catch(() => setMissing(true));
  }, [slug]);

  if (missing) return <NotFound />;
  if (!category) return <div className="spinner" />;

  return (
    <ProductBrowser
      category={slug}
      banner={category.image}
      eyebrow={category.tagline || 'Collection'}
      heading={category.name}
      intro={category.description}
    />
  );
}
