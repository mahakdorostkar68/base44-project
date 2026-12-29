import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyDetail from './pages/PropertyDetail';
import Wishlist from './pages/Wishlist';
import NotFound from './pages/NotFound';
import { PrivacyPolicy, Terms } from './pages/Legal';
import { WishlistProvider } from './lib/wishlist';

function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const scroll = () =>
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const frame = requestAnimationFrame(scroll);
      const timer = window.setTimeout(scroll, 180);
      return () => {
        cancelAnimationFrame(frame);
        window.clearTimeout(timer);
      };
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash, key]);

  return null;
}

export default function App() {
  return (
    <WishlistProvider>
      <BrowserRouter>
        <ScrollManager />
        <div className="flex min-h-screen flex-col bg-white">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/properties" element={<Properties />} />
              <Route path="/properties/:slug" element={<PropertyDetail />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <AIAssistant />
      </BrowserRouter>
    </WishlistProvider>
  );
}
