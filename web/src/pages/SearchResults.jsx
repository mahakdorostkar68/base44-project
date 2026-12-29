import { useSearchParams } from 'react-router-dom';
import ProductBrowser from '../components/ProductBrowser';

export default function SearchResults() {
  const [params] = useSearchParams();
  const q = params.get('q') || '';
  return (
    <ProductBrowser
      eyebrow="Search"
      heading={q ? `Results for “${q}”` : 'Search the collection'}
      intro="Refine by category, material, price or availability."
    />
  );
}
