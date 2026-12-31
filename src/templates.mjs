import { site, nav, services, industries, areas, clients, reviews, comparison, partners } from './site.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const svg = (inner) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const I = {
  phone: svg('<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>'),
  x: svg('<path d="M18 6 6 18M6 6l12 12"/>'),
  menu: svg('<path d="M4 6h16M4 12h16M4 18h16"/>'),
  check: svg('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'),
  badge: svg('<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76"/><path d="m9 12 2 2 4-4"/>'),
  chevron: svg('<path d="m6 9 6 6 6-6"/>'),
};
const icon = (name, size = 24) => `<img src="/images/icons/${name}.svg" alt="" width="${size}" height="${size}">`;

const callButton = (cls) => `<a class="btn ${cls}" href="${site.tel}">${I.phone}${site.phone}</a>`;
const logo = (file) => `<a class="logo" href="/"><img src="/images/${file}.svg" alt="${site.name}" width="202" height="54"></a>`;

function header(path) {
  const links = nav.map(([href, label]) => {
    const current = path === href ? ' aria-current="page"' : '';
    return `<a href="${href}"${current}>${label}</a>`;
  }).join('\n      ');
  return `<header class="header">
  <div class="header-row">
    ${logo('logo')}
    <nav class="nav" aria-label="Main">
      ${links}
    </nav>
    <div class="header-cta">
      <a class="header-phone" href="${site.tel}">${I.phone}${site.phone}</a>
      <a class="btn btn-cyan btn-sm" href="/contact">Get a quote</a>
    </div>
    <a class="call-btn btn-cyan" href="${site.tel}" aria-label="Call ${site.phone}">${I.phone}</a>
    <button class="menu-btn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="drawer">${I.menu.replace('<svg', '<svg class="open"')}${I.x.replace('<svg', '<svg class="close"')}</button>
  </div>
  <nav class="drawer" id="drawer" aria-label="Mobile">
      ${links}
      <a class="btn btn-cyan" href="/contact">Get a quote</a>
      ${callButton('btn-outline')}
  </nav>
</header>`;
}

function footer(pages) {
  const list = (title, items) => `<div>
        <h2>${title}</h2>
        <ul>
          ${items.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join('\n          ')}
        </ul>
      </div>`;
  return `<footer class="footer">
  <div class="wrap">
    <div class="footer-top">
      <div>
        ${logo('logo-white')}
        <p class="footer-tag">One technology company, accountable end to end.</p>
        <p class="footer-about">A Tampa Bay managed IT company. One team for your network, cameras, AV and cloud, run by the people who do the work.</p>
        <ul class="footer-contact">
          <li>${icon('pin', 18)}<a href="${site.map}">${site.street}, ${site.city}</a></li>
          <li>${icon('phone', 18)}<a href="${site.tel}">${site.phone}</a></li>
          <li>${icon('mail', 18)}<a href="mailto:${site.sales}">${site.sales}</a></li>
          <li>${icon('clock', 18)}<span>${site.hours}</span></li>
          <li>${icon('check', 18)}<span>Insured</span></li>
          <li>${icon('check', 18)}<a href="/about">Authorized Microsoft, Google, Cisco &amp; Adobe partner</a></li>
        </ul>
      </div>
      <div class="footer-links">
      ${list('Services', services)}
      ${list('Industries', industries.map((p) => [p, pages[p].card.title]))}
      ${list('Service Areas', areas)}
      ${list('Company', [['/about', 'About'], ['/contact', 'Contact'], ['/contact', 'Request a Quote'], ['/privacy', 'Privacy Policy'], ['/returns', 'Returns & Cancellations']])}
      </div>
    </div>
    <div class="footer-bottom">
      <p>© ${new Date().getFullYear()} Crossroads Tech &amp; Travel Group, Inc. Crossroads Technology is a division of Crossroads Tech &amp; Travel Group, Inc. All rights reserved.</p>
      <p>Serving Tampa, St. Petersburg, Clearwater, Brandon and Orlando, Florida.</p>
    </div>
  </div>
</footer>`;
}

const heading = (title, text, cls = '') => `<div class="heading ${cls}">
      <h2>${esc(title)}</h2>${text ? `\n      <p>${esc(text)}</p>` : ''}
    </div>`;

const card = (page, more = 'Learn more') => `<a class="card" href="${page.path}">
        <div>
          <span class="icon-tile">${icon(page.card.icon)}</span>
          <h3>${esc(page.card.title)}</h3>
          <p class="small">${esc(page.card.text)}</p>
        </div>
        <span class="more">${more}${icon('arrow-navy')}</span>
      </a>`;
const cards = (pages, paths, cls = '', more) => `<div class="cards ${cls}">
      ${paths.map((p) => card(pages[p], more)).join('\n      ')}
    </div>`;

const faq = (items) => `<section class="section tint">
  <div class="wrap">
    ${heading('Frequently asked', '', 'center')}
    <div class="faq">
      ${items.map(({ q, a }) => `<details>
        <summary>${esc(q)}${I.chevron}</summary>
        <p>${esc(a)}</p>
      </details>`).join('\n      ')}
    </div>
  </div>
</section>`;

const cta = (c) => `<section class="cta">
  <div class="wrap">
    <div class="cta-text">
      <h2>${esc(c.heading)}</h2>
      <p>${esc(c.text)}</p>
    </div>
    <div class="actions">
      ${callButton('btn-cyan')}
      <a class="btn btn-ghost" href="/contact">Request a quote</a>
    </div>
  </div>
</section>`;

const areaChips = (title, cls = '') => `<section class="section ${cls}">
  <div class="wrap">
    ${heading(title, '', 'center tight')}
    <ul class="chips center">
      ${areas.map(([href, label]) => `<li><a class="chip" href="${href}">${label}</a></li>`).join('\n      ')}
    </ul>
  </div>
</section>`;

const partnersSection = () => `<section class="section tint">
  <div class="wrap">
    ${heading('Authorized partners', 'We’re an authorized partner with each of these vendors, so licensing, warranty and support escalation go straight through us instead of a reseller you’ve never spoken to.')}
    <div class="partners">
      ${partners.map(([name, file, text]) => `<div class="partner">
        <div class="partner-logo">${file ? `<img src="/images/partners/${file}.svg" alt="" height="30">` : `<span class="wordmark" aria-hidden="true">${name.split(' ')[0]}</span>`}</div>
        <h3>${name}</h3>
        <p class="badge">${I.badge}Authorized Partner</p>
        <p class="meta">${text}</p>
      </div>`).join('\n      ')}
    </div>
  </div>
</section>`;

function pageHead(page, pages) {
  const parent = page.path.split('/').length > 2 ? pages['/' + page.path.split('/')[1]] : null;
  const trail = [['/', 'Home'], ...(parent ? [[parent.path, parent.crumb]] : [])];
  return `<section class="page-head">
  <nav class="crumbs" aria-label="Breadcrumb">
    <ol>
      ${trail.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join('\n      ')}
      <li aria-current="page">${esc(page.crumb)}</li>
    </ol>
  </nav>
  <div class="page-head-inner">
    <div class="wrap">
      <h1>${esc(page.heading)}</h1>
      <p class="lede">${esc(page.intro)}</p>
    </div>
  </div>
</section>`;
}

const reviewCard = (r) => `<figure class="review-card"><span class="stars" role="img" aria-label="5 out of 5 stars">★★★★★</span><blockquote>${esc(r.quote)}</blockquote><figcaption class="meta">${r.name}, Google review</figcaption></figure>`;

// Article body. The first paragraph is styled as a lead. Markers:
//   <!-- services -->            the full service list
//   <!-- chips: One | Two -->    a row of place names
//   <!-- review: legal -->       a review from src/site.mjs
function article(page, pages) {
  if (page.path === '/about') return `<div class="prose story">\n${page.body}\n</div>`;
  const end = page.body.indexOf('</p>') + 4;
  const parts = [`<div class="prose lead">${page.body.slice(0, end)}</div>`];
  for (const part of page.body.slice(end).split(/(<!--.*?-->)/)) {
    const chips = part.match(/^<!-- chips: (.*) -->$/);
    const reviewKey = part.match(/^<!-- review: (.*) -->$/);
    if (part === '<!-- services -->') {
      parts.push(`<ul class="service-list">
        ${services.map(([p]) => `<li><a href="${p}">${esc(pages[p].card.title)}</a><p class="small">${esc(pages[p].card.text)}</p></li>`).join('\n        ')}
      </ul>`);
    } else if (reviewKey) {
      parts.push(reviewCard(reviews[reviewKey[1]]));
    } else if (chips) {
      parts.push(`<ul class="chips">${chips[1].split(' | ').map((c) => `<li class="chip">${esc(c)}</li>`).join('')}</ul>`);
    } else if (part.trim()) parts.push(`<div class="prose">${part.trim()}</div>`);
  }
  return parts.join('\n');
}

function aside(page, pages) {
  const all = { services: ['/services', 'All services'], industries: ['/industries', 'All industries'], 'service-areas': ['/service-areas', 'All service areas'] }[page.path.split('/')[1]];
  const row = (href, label, cls = '') => `<a class="row-link ${cls}" href="${href}">${esc(label)}${icon('arrow')}</a>`;
  return `<aside class="aside">
        <h3>${esc(page.aside.title)}</h3>
        <ul>
          ${page.aside.links.map((l) => `<li>${Array.isArray(l) ? row(...l) : row(l, pages[l].card.title)}</li>`).join('\n          ')}
        </ul>
        ${all ? row(...all, 'all') : ''}
        <a class="btn btn-cyan" href="/contact">Request a quote</a>
        <a class="aside-phone" href="${site.tel}">${site.phone}</a>
      </aside>`;
}

const split = (page, pages) => `<section class="section">
  <div class="wrap split">
    <div class="stack">
      ${article(page, pages)}
    </div>
    ${aside(page, pages)}
  </div>
</section>`;

function home(page, pages) {
  return `<section class="hero">
  <div class="wrap hero-split">
    <div>
      <p class="eyebrow">Tampa Bay · Managed IT &amp; Networking</p>
      <h1>Managed IT for Tampa Bay businesses, from <span>the same team</span>.</h1>
      <p class="lede">We’re a Tampa technology company for small and mid-sized businesses. We design, install and support networks and Wi-Fi, security cameras, AV and Microsoft 365, and we pick up the phone when something breaks.</p>
      <div class="actions">
        <a class="btn btn-cyan" href="/contact">Get a quote</a>
        ${callButton('btn-ghost')}
      </div>
      <p class="note small">${icon('pin', 17)}Based in Tampa · Serving Tampa Bay and Orlando</p>
    </div>
    <div class="hero-photo"><img src="/images/technician.jpg" alt="Crossroads Technology technician working at a network rack" width="300" height="400" fetchpriority="high"></div>
  </div>
</section>
<section class="trusted">
  <p class="eyebrow">Trusted by</p>
  <ul class="clients">${clients.map((c) => `<li>${c}</li>`).join('')}</ul>
</section>
<section class="section">
  <div class="wrap">
    ${heading('One company for your everyday technology', 'A lot of offices end up with an IT company, a camera company, a phone vendor and an ISP who all point at each other. We bring them together, so there’s one number to call.')}
    ${cards(pages, services.slice(0, 8).map(([p]) => p))}
    <a class="more more-lg" href="/services">See all ${services.length} services${icon('arrow')}</a>
  </div>
</section>
<section class="section-lg tint">
  <div class="wrap reviews">
    ${[reviews.office, reviews.event].map((r) => `<figure class="review">
      <div class="mark" aria-hidden="true">“</div>
      <blockquote>${esc(r.quote)}</blockquote>
      <figcaption>
        <span class="stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
        <div><h3>${r.name}</h3><p class="meta">${r.who} · Google review</p></div>
      </figcaption>
    </figure>`).join('\n    ')}
  </div>
</section>
<section class="section-lg different">
  <div class="wrap">
    ${heading('How we’re different', 'What working with us looks like next to a typical IT provider.')}
    <div class="compare">
      <div class="compare-row compare-head"><p class="eyebrow">Typical IT provider</p><p class="eyebrow">Crossroads Technology</p></div>
      ${comparison.map(([a, b]) => `<div class="compare-row"><div class="no">${I.x}<p>${esc(a)}</p></div><div class="yes">${I.check}<p>${esc(b)}</p></div></div>`).join('\n      ')}
    </div>
    <a class="more more-lg more-light" href="/about">Who we are and how we got started${icon('arrow')}</a>
  </div>
</section>
<section class="section">
  <div class="wrap">
    ${heading('Industries we know well', 'Most of our clients fall into three groups. We know their buildings, their busy seasons and the software they run.', 'center')}
    ${cards(pages, industries, 'cols-3')}
  </div>
</section>
${partnersSection()}
<section class="section">
  <div class="wrap">
    ${heading('Where we work', 'We’re based in Tampa and on site across Hillsborough and Pinellas every week. We also take project work in Orlando and along I-4.', 'center')}
    <ul class="chips center pins">
      ${areas.map(([href, label]) => `<li><a class="chip" href="${href}">${icon('pin', 16)}${label}</a></li>`).join('\n      ')}
    </ul>
  </div>
</section>
${faq(page.faq)}
${cta(page.cta)}`;
}

function contact(page, pages) {
  const item = (ic, title, text, href) => `<li><${href ? `a href="${href}"` : 'div'} class="contact-item">${icon(ic, 20)}<span><b>${title}</b><span class="meta">${text}</span></span></${href ? 'a' : 'div'}></li>`;
  const field = (label, name, attrs) => `<label class="field">${label}<input name="${name}" ${attrs}></label>`;
  return `${pageHead(page, pages)}
<section class="section">
  <div class="wrap contact-cols">
    <div class="contact-info">
      <h2>Get in touch</h2>
      <p>For anything physical, like cameras or AV, we’ll come see the space before we quote it. Physical work can’t be priced accurately from a phone call, and a quote that pretends otherwise turns into a change order.</p>
      <ul class="contact-list">
        ${item('phone', site.phone, site.hours, site.tel)}
        ${item('mail', site.sales, 'New projects and quotes', `mailto:${site.sales}`)}
        ${item('mail', site.support, 'Existing clients: support requests', `mailto:${site.support}`)}
        ${item('pin', site.street, site.city, site.map)}
        ${item('clock', site.hours, 'Emergency support available for managed clients')}
      </ul>
    </div>
    <div class="quote-box">
      <h3>Request a quote</h3>
      <p>Tell us what you’re working on. We respond the same business day.</p>
      <form class="form" id="quote-form" action="/api/contact" method="post">
        <div class="form-grid">
          ${field('Name', 'name', 'required maxlength="120" autocomplete="name" placeholder="Jane Smith"')}
          ${field('Email', 'email', 'type="email" required maxlength="200" autocomplete="email" placeholder="jane@yourcompany.com"')}
          ${field('Service Address', 'address', 'maxlength="250" autocomplete="street-address" placeholder="123 Main St. Tampa, FL 33609"')}
          ${field('Business Name', 'business', 'maxlength="200" autocomplete="organization" placeholder="Your Company LLC"')}
          ${field('Phone', 'phone', 'type="tel" maxlength="40" autocomplete="tel" placeholder="(813) 555-0123"')}
          <label class="field">Preferred Contact Method<select name="contactMethod"><option value="">Select...</option><option>Call</option><option>Text</option><option>Email</option></select></label>
        </div>
        <label class="field">Tell us about your issue or what you would like our help with!<textarea name="note" maxlength="5000" placeholder="We would like assistance with..."></textarea></label>
        <div class="hp" aria-hidden="true"><label>Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label></div>
        <button class="btn btn-cyan" type="submit">Send request</button>
        <p class="form-status" role="status"></p>
      </form>
    </div>
  </div>
</section>
${areaChips('Where we work', 'tint')}`;
}

function servicesIndex(page, pages) {
  return `${pageHead(page, pages)}
${page.sections.map((s, i) => `<section class="section${i % 2 ? ' tint' : ''}">
  <div class="wrap">
    ${s.cards.length ? heading(s.heading, s.text) + '\n    ' + cards(pages, s.cards, 'fill') : heading(s.heading, s.text, 'center flush')}
  </div>
</section>`).join('\n')}
${cta(page.cta)}`;
}

const indexPage = (paths, cls, more) => (page, pages) => `${pageHead(page, pages)}
<section class="section">
  <div class="wrap">
    ${cards(pages, paths, cls, more)}
  </div>
</section>
${cta(page.cta)}`;

const detail = (page, pages) => `${pageHead(page, pages)}
${split(page, pages)}
${faq(page.faq)}
${page.path.startsWith('/services/') ? areaChips('Available across Tampa Bay and Orlando') + '\n' : ''}${cta(page.cta)}`;

const legal = (page, pages) => `${pageHead(page, pages)}
<section class="legal"><div class="prose">
${page.body}
</div></section>`;

const routes = {
  '/': home,
  '/about': (p, all) => `${pageHead(p, all)}\n${split(p, all)}\n${partnersSection()}\n${cta(p.cta)}`,
  '/contact': contact,
  '/services': servicesIndex,
  '/industries': indexPage(industries, 'cols-3'),
  '/service-areas': indexPage(areas.map(([p]) => p), 'cols-3', 'View area'),
  '/privacy': legal,
  '/terms': legal,
  '/returns': legal,
  '/404': () => `<section class="not-found"><h2>Page not found</h2><p>This page doesn’t exist or has moved.</p><a class="btn btn-cyan" href="/">Back to home</a></section>`,
};

const toLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

// Structured data: who the business is, what this page offers, and where it sits.
function structuredData(page, pages) {
  const id = `${site.url}/#business`;
  const cities = areas.map(([, label]) => ({ '@type': 'City', name: label }));
  const graph = [{
    '@type': 'ProfessionalService',
    '@id': id,
    name: site.name,
    legalName: site.legalName,
    url: `${site.url}/`,
    description: pages['/'].description,
    telephone: '+18139215733',
    email: site.sales,
    logo: `${site.url}/images/logo.svg`,
    image: `${site.url}/images/social.jpg`,
    foundingDate: '2024-04-01',
    address: { '@type': 'PostalAddress', streetAddress: site.street, addressLocality: 'Tampa', addressRegion: 'FL', postalCode: '33635', addressCountry: 'US' },
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: site.opens, closes: site.closes },
    areaServed: cities,
    sameAs: site.profiles,
  }];
  if (page.path === '/') graph.push({ '@type': 'WebSite', '@id': `${site.url}/#website`, url: `${site.url}/`, name: site.name, publisher: { '@id': id } });
  const [, section, slug] = page.path.split('/');
  if (slug) {
    const city = section === 'service-areas' && cities.find((c) => c.name.startsWith(page.crumb));
    graph.push({
      '@type': 'Service',
      name: section === 'services' ? page.card.title : page.heading,
      description: page.description,
      url: site.url + page.path,
      provider: { '@id': id },
      areaServed: city || cities,
    });
  }
  if (page.crumb) {
    const trail = [['/', 'Home'], ...(slug ? [['/' + section, pages['/' + section].crumb]] : []), [page.path, page.crumb]];
    graph.push({ '@type': 'BreadcrumbList', itemListElement: trail.map(([path, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site.url + path })) });
  }
  return toLd({ '@context': 'https://schema.org', '@graph': graph });
}

export function render(page, pages) {
  const main = (routes[page.path] || detail)(page, pages);
  const url = site.url + page.path;
  const image = `${site.url}/images/social.jpg`;
  const missing = page.path === '/404';
  return `<!doctype html>
<html lang="en-US">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
${missing ? '<meta name="robots" content="noindex">' : `<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${image}">
${structuredData(page, pages)}`}
<link rel="icon" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/styles.css">
<script src="/main.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(page.path)}
<main id="main">
${main}
</main>
${footer(pages)}
</body>
</html>
`;
}

// Analytics and chat load only on the real domain, so previews don't pollute the data.
export const trackingScript = () => `
if (/(^|\\.)crossroadstechnology\\.co$/.test(location.hostname)) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', '${site.analyticsId}');
  window.$zoho = window.$zoho || {};
  $zoho.salesiq = $zoho.salesiq || { ready: function () {} };
  for (const [src, id] of [['https://www.googletagmanager.com/gtag/js?id=${site.analyticsId}'], ['${site.pageSense}'], ['${site.salesIq}', 'zsiqscript']]) {
    const s = document.createElement('script');
    s.src = src; s.async = true; if (id) s.id = id;
    document.head.append(s);
  }
}
`;
