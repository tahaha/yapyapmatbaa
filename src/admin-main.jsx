import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AdminApp from './AdminApp.jsx';
import './index.css';
import { loadPublishedData } from './data/publishedData.js';

// Yayınlanmış veriyi (site-data.json) okuduktan sonra sayfayı çiz.
loadPublishedData().then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <AdminApp />
    </StrictMode>,
  );
});
