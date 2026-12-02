import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router";
import './index.css'
import App from './App.jsx'
import ScrollToTop from './UI/Scrolltotop';
import { HelmetProvider } from 'react-helmet-async';

createRoot(document.getElementById('root')).render(
  <HelmetProvider>
    <BrowserRouter>
    <ScrollToTop />
    <App />
  </BrowserRouter>
  </HelmetProvider>,
  
)
