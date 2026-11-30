import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import CookieBanner from './components/CookieBanner.jsx';
import KvkkPage from './pages/KvkkPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import { getCurrentProductSlug } from './routing/sitePaths.js';
import './index.css';
import { loadPublishedData } from './data/publishedData.js';
import { setupClickTracking, startAnalytics } from './lib/analytics.js';

const pathname = window.location.pathname;
const productSlug = getCurrentProductSlug();
const isProductsPage = /\/urunler\/?$/.test(pathname);
const isKvkkPage = /\/kvkk\/?$/.test(pathname);

function pickPage() {
  if (productSlug) return () => <ProductDetailPage slug={productSlug} />;
  if (isProductsPage) return ProductsPage;
  if (isKvkkPage) return KvkkPage;
  return App;
}
const Page = pickPage();

// Yayınlanmış veriyi (site-data.json) okuduktan sonra sayfayı çiz.
loadPublishedData().then(() => {
  startAnalytics();
  setupClickTracking();
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Page />
      <CookieBanner />
    </StrictMode>,
  );
});
