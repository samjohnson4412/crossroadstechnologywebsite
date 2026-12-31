// Business details and lists shared across pages.
export const site = {
  url: 'https://crossroadstechnology.co',
  name: 'Crossroads Technology',
  phone: '(813) 921-5733',
  tel: 'tel:+18139215733',
  sales: 'sales@crossroadstechnology.co',
  support: 'support@crossroadstechnology.co',
  street: '6706 Camden Bay Dr. STE 205',
  city: 'Tampa, FL 33635',
  map: 'https://maps.google.com/?q=6706+Camden+Bay+Dr+STE+205+Tampa+FL+33635',
  hours: 'Monday – Friday, 8:00am – 5:00pm ET',
  analyticsId: 'G-X9D95N1M4E',
  pageSense: 'https://cdn.pagesense.io/js/crossroadstechtravelgroup/4da77acedf1e42d1ae6c36791c4f6985.js',
  salesIq: 'https://salesiq.zohopublic.com/widget?wc=siqed74ab38f92719b16e76926899cf782b594082034431c59e0e7c4df06394bde5b7bff7fb27afcea6a4496459acd880b6',
};

export const nav = [
  ['/services', 'Services'],
  ['/industries', 'Industries'],
  ['/service-areas', 'Service Areas'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
];

// [path, short name used in the footer]. This order is used everywhere.
export const services = [
  ['/services/managed-it-services', 'Managed IT'],
  ['/services/networking-wifi', 'Networking & Wi-Fi'],
  ['/services/structured-cabling', 'Low-Voltage Cabling'],
  ['/services/security-cameras', 'Security Cameras'],
  ['/services/audio-visual', 'Audio Visual'],
  ['/services/microsoft-365', 'Microsoft 365'],
  ['/services/internet-phone-systems', 'Internet & Phones'],
  ['/services/access-control', 'Access Control'],
  ['/services/point-of-sale', 'Point of Sale'],
  ['/services/home-theater', 'Home Theater'],
  ['/services/technology-audits', 'Technology Audits'],
];

export const industries = [
  '/industries/schools',
  '/industries/churches',
  '/industries/law-firms',
  '/industries/retail-construction',
];

export const areas = [
  ['/service-areas/tampa', 'Tampa, FL'],
  ['/service-areas/st-petersburg', 'St. Petersburg, FL'],
  ['/service-areas/clearwater', 'Clearwater, FL'],
  ['/service-areas/brandon', 'Brandon, FL'],
  ['/service-areas/orlando', 'Orlando, FL'],
];

export const clients = ['ITD Cloud', 'iDogCam', 'Helium Mobile', 'Florida Lantern Project'];

export const review = {
  quote: 'I sent in a ticket on a Friday afternoon for an issue regarding accessing my files on my laptop. Before noon on Saturday Sam had fixed it for me, allowing me to be able to handle a few things over the weekend without having to go into the office. I can’t recommend Crossroads Technology enough!',
  name: 'Cady Nessralla',
  who: 'Small law firm · Tampa Bay',
  source: 'Google review',
};

export const comparison = [
  ['Separate vendors for IT, cameras, AV and phones, each pointing at the others', 'One company covers your network, cameras, AV, phones and Microsoft 365'],
  ['Tickets go into a queue and you explain the problem again', 'You reach a technician who already knows your setup. One client’s Friday-afternoon ticket was fixed before noon Saturday.'],
  ['A long-term contract before work starts', 'Month-to-month managed plans. Longer terms only if you want rate certainty.'],
  ['Your network documentation stays with the provider', 'You get the network diagram, port maps, logins and test results, and they stay yours'],
  ['Upgrades recommended by default', 'We’ll tell you when the cheaper fix is the right one'],
  ['Quotes that grow through change orders', 'Written quotes that say what’s included. If we missed something in our scope, that’s on us.'],
];

// logo: file in public/images/partners, or null to show the name as text
export const partners = [
  ['Microsoft', 'microsoft', 'Microsoft 365, Windows and tenant security'],
  ['Google', 'google', 'Workspace, Chromebooks and Classroom'],
  ['Cisco', 'cisco', 'Switching, routing and network security'],
  ['Zoom', 'zoom', 'Meetings, phone and conference rooms'],
  ['Adobe', 'adobe', 'Creative Cloud licensing and deployment'],
  ['HPE', null, 'Servers, storage and Aruba networking'],
  ['Dell', 'dell', 'Workstations, servers and enterprise hardware'],
  ['Lenovo', 'lenovo', 'Workstations, laptops and managed fleets'],
  ['SMART Technologies', null, 'Interactive displays for classrooms'],
];
