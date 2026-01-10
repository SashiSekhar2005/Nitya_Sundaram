import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter , BrowserRouter } from "react-router";
import './index.css'
import App from './App.jsx'
import ScrollToTop from './UI/Scrolltotop';

createRoot(document.getElementById('root')).render(
  
  <HashRouter>
    <ScrollToTop />
    <App />
  </HashRouter>,
)
