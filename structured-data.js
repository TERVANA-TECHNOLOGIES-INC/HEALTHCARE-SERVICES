const SITE_URL = 'https://health.tervanatech.ca';
const COMPANY_URL = 'https://www.tervanatech.ca';
const ORGANIZATION_ID = `${COMPANY_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const organization = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Tervana Technologies Inc.',
  legalName: 'Tervana Technologies Inc.',
  url: `${COMPANY_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/tervana-logo.png`,
  },
  email: 'info@tervanatech.ca',
  telephone: '+1-431-813-3252',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '225 El Tassi Dr',
    addressLocality: 'Winnipeg',
    addressRegion: 'MB',
    postalCode: 'R3W 0L8',
    addressCountry: 'CA',
  },
  areaServed: {
    '@type': 'AdministrativeArea',
    name: 'Manitoba, Canada',
  },
};

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: 'Tervana Technologies',
  alternateName: 'Tervana Technologies Healthcare IT',
  publisher: { '@id': ORGANIZATION_ID },
  inLanguage: 'en-CA',
};

const pages = {
  'index.html': {
    path: '/',
    name: 'Tervana Technologies | Manitoba Healthcare IT',
    type: 'WebPage',
  },
  'services/index.html': {
    path: '/services/',
    name: 'Healthcare IT Services Manitoba | Tervana Technologies',
    breadcrumb: 'Services',
    service: {
      name: 'Managed Healthcare IT Services',
      description: 'Managed IT, cybersecurity, Microsoft 365, identity, EMR infrastructure and business continuity for Manitoba clinics.',
    },
  },
  'clinic-builds/index.html': {
    path: '/clinic-builds/',
    name: 'New Clinic Technology Builds Manitoba | Tervana Technologies',
    breadcrumb: 'Clinic Builds',
    service: {
      name: 'New Clinic Technology Builds',
      description: 'Technology planning, network deployment, cloud identity, clinical vendor coordination and go-live support for new Manitoba clinics.',
    },
  },
  'phia/index.html': {
    path: '/phia/',
    name: 'PHIA-Aligned Healthcare IT Manitoba | Tervana Technologies',
    breadcrumb: 'PHIA Safeguards',
    service: {
      name: 'PHIA-Aligned Technology Safeguards',
      description: 'Practical identity, device, communication, network, operations and recovery safeguards supporting Manitoba healthcare privacy obligations.',
    },
  },
  'medical/index.html': {
    path: '/medical/',
    name: 'Medical Clinic IT Manitoba | Tervana Technologies',
    breadcrumb: 'Medical Clinics',
    service: {
      name: 'Medical Clinic IT Services',
      description: 'Managed technology, EMR infrastructure, secure connectivity and cybersecurity services designed around Manitoba medical clinic workflows.',
    },
  },
  'dental/index.html': {
    path: '/dental/',
    name: 'Dental IT Manitoba & Winnipeg | Tervana Technologies',
    breadcrumb: 'Dental Practices',
    service: {
      name: 'Dental Practice IT Services',
      description: 'Dental imaging infrastructure, operatory connectivity, secure networks, backup and vendor coordination for Manitoba dental practices.',
    },
  },
  'about/index.html': {
    path: '/about/',
    name: 'Healthcare Focus | Tervana Technologies',
    breadcrumb: 'About',
    type: 'AboutPage',
  },
  'contact/index.html': {
    path: '/contact/',
    name: 'Healthcare IT Consultation Manitoba | Tervana Technologies',
    breadcrumb: 'Consultation',
    type: 'ContactPage',
  },
};

export function schemaForPage(pageKey) {
  const page = pages[pageKey] || pages['index.html'];
  const url = `${SITE_URL}${page.path}`;
  const webpageId = `${url}#webpage`;
  const graph = [];

  if (pageKey === 'index.html' || pageKey === 'about/index.html') {
    graph.push(organization);
  }

  if (pageKey === 'index.html') {
    graph.push(website);
  }

  const webPage = {
    '@type': page.type || 'WebPage',
    '@id': webpageId,
    url,
    name: page.name,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
    inLanguage: 'en-CA',
  };

  if (page.breadcrumb) {
    webPage.breadcrumb = { '@id': `${url}#breadcrumb` };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Healthcare IT',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: page.breadcrumb,
          item: url,
        },
      ],
    });
  }

  if (page.service) {
    const serviceId = `${url}#service`;
    webPage.mainEntity = { '@id': serviceId };
    graph.push({
      '@type': 'Service',
      '@id': serviceId,
      name: page.service.name,
      description: page.service.description,
      url,
      provider: {
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name: 'Tervana Technologies Inc.',
        url: `${COMPANY_URL}/`,
      },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: 'Manitoba, Canada',
      },
      audience: {
        '@type': 'Audience',
        audienceType: 'Medical and dental practices',
      },
    });
  }

  graph.push(webPage);

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
