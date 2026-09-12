import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter , BrowserRouter } from "react-router";
import './index.css'
import App from './App.jsx'
import ScrollToTop from './UI/Scrolltotop';
import { HelmetProvider } from 'react-helmet-async';

createRoot(document.getElementById('root')).render(
  <HelmetProvider>
    <HashRouter>
    <ScrollToTop />
    <App />
  </HashRouter>
  </HelmetProvider>,
  
)
