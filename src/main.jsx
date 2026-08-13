import React from 'react';
import { createRoot } from 'react-dom/client';
import { SiteLayout } from './site.jsx';
import { Home, Services, ClinicBuilds, Phia, Medical, Dental, About, Contact } from './pages.jsx';
import './styles.css';

const routes = {
  '/': Home,
  '/services/': Services,
  '/clinic-builds/': ClinicBuilds,
  '/phia/': Phia,
  '/medical/': Medical,
  '/dental/': Dental,
  '/about/': About,
  '/contact/': Contact,
};

const normalized = window.location.pathname.endsWith('/') ? window.location.pathname : `${window.location.pathname}/`;
const Page = routes[normalized] || Home;

createRoot(document.getElementById('root')).render(
  <React.StrictMode><SiteLayout><Page /></SiteLayout></React.StrictMode>
);
