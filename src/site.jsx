import React, { useEffect, useState } from 'react';
import { ArrowRight, MapPin, Menu, X } from 'lucide-react';

export const nav = [
  ['Services', '/services/'], ['Clinic Builds', '/clinic-builds/'], ['PHIA', '/phia/'],
  ['Medical', '/medical/'], ['Dental', '/dental/'], ['About', '/about/'],
];
export const BOOKING_URL = 'https://www.tervanatech.ca/booking-calendar/healthcare-it-consultation?utm_medium=page_links';

export function Mark({ light = false }) {
  return <a className={`brand ${light ? 'brand-light' : ''}`} href="/">
    <img src="/tervana-healthcare-mark.png" alt="Tervana Technologies" />
    <span><strong>Tervana</strong><b>Technologies</b></span>
  </a>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = () => window.innerWidth > 980 && setOpen(false);
    window.addEventListener('resize', close);
    return () => window.removeEventListener('resize', close);
  }, []);
  const current = window.location.pathname;
  return <header className="site-header">
    <div className="nav-frame">
      <a className="header-brand" href="/">
        <span className="header-brand-mark"><img src="/tervana-healthcare-mark.png" alt="Tervana Technologies"/></span>
        <span className="header-brand-name"><small>Tervana</small><strong>Technologies</strong></span>
      </a>
      <nav className="header-nav" aria-label="Primary navigation">{nav.map(([label, href],i) => <a className={current.startsWith(href) ? 'active' : ''} aria-current={current.startsWith(href) ? 'page' : undefined} href={href} key={href}><span>0{i+1}</span>{label}</a>)}</nav>
      <a className="header-cta" href={BOOKING_URL} target="_blank" rel="noopener noreferrer"><span><small>Have a clinic project?</small><strong>Book a consultation</strong></span><i><ArrowRight/></i></a>
      <button className="mobile-trigger" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
    <div className="header-context"><span><i/> Manitoba healthcare technology</span><span>Design / Deploy / Secure / Manage</span><span>Healthcare IT by Tervana Technologies</span></div>
    {open && <nav className="mobile-panel">{nav.map(([label, href],i) => <a href={href} key={href}><span>0{i+1}</span>{label}</a>)}<a className="mobile-contact" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book a consultation <ArrowRight size={16}/></a></nav>}
  </header>;
}

export function Footer() {
  return <footer>
    <div className="wrap footer-lead"><p>Ready when your clinic is.</p><a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book a healthcare IT consultation <ArrowRight/></a></div>
    <div className="wrap footer-grid">
      <div><Mark light/><p>Our healthcare IT services for secure, connected Manitoba clinics.</p></div>
      <div><b>Explore</b><a href="/services/">Services</a><a href="/clinic-builds/">Clinic Builds</a><a href="/phia/">PHIA safeguards</a></div>
      <div><b>Practices</b><a href="/medical/">Medical clinics</a><a href="/dental/">Dental practices</a><a href="/about/">About Tervana</a></div>
      <div><b>Connect</b><a href="mailto:info@tervanatech.ca">info@tervanatech.ca</a><a href="https://tervanatech.ca">tervanatech.ca</a><a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book a consultation</a></div>
    </div>
    <div className="wrap footer-base"><span>© {new Date().getFullYear()} Tervana Technologies Inc.</span><span>Technology safeguards support regulatory compliance but cannot guarantee it.</span></div>
  </footer>;
}

export function SiteLayout({ children }) { return <><a className="skip-link" href="#main-content">Skip to content</a><Header/><main id="main-content">{children}</main><Footer/></>; }

export function ArrowLink({ href, children, light = false }) {
  const opensExternal = /^https?:\/\//.test(href);
  return <a className={`arrow-link ${light ? 'light' : ''}`} href={href} target={opensExternal ? '_blank' : undefined} rel={opensExternal ? 'noopener noreferrer' : undefined}>{children}<ArrowRight size={18}/></a>;
}

export function PageIntro({ code, eyebrow, title, text, children, tone = '' }) {
  return <section className={`page-intro ${tone}`}><div className="wrap page-intro-grid">
    <span className="page-code">{code}</span><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{text}</p>{children}</div>
  </div></section>;
}

export function Marquee({ children }) { return <div className="marquee"><div>{children}<i/> {children}<i/> {children}</div></div>; }

export function NextJourney({ eyebrow, title, text, href, label, number }) {
  const opensBooking = href === BOOKING_URL;
  return <section className="next-journey"><a href={href} target={opensBooking ? '_blank' : undefined} rel={opensBooking ? 'noopener noreferrer' : undefined} className="wrap next-journey-grid">
    <span className="journey-number">{number}</span>
    <div><span className="eyebrow light">{eyebrow}</span><h2>{title}</h2><p>{text}</p></div>
    <span className="journey-action">{label}<i><ArrowRight/></i></span>
  </a></section>;
}
