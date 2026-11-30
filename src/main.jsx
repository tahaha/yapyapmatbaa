import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import { getCurrentProductSlug } from './routing/sitePaths.js';
import './index.css';
import { loadPublishedData } from './data/publishedData.js';

const productSlug = getCurrentProductSlug();
const isProductsPage = /\/urunler\/?$/.test(window.location.pathname);
const Page = productSlug ? () => <ProductDetailPage slug={productSlug} /> : isProductsPage ? ProductsPage : App;

// Yayınlanmış veriyi (site-data.json) okuduktan sonra sayfayı çiz.
loadPublishedData().then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Page />
    </StrictMode>,
  );
});
