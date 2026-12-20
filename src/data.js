export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

export const profile = {
  firstName: 'James',
  lastName: 'Carter',
  role: 'Full Stack Developer',
  location: 'Toronto, Canada',
  email: 'hello@jamescarter.dev',
  phone: '+1 (647) 123-4567',
  languages: 'English, French',
  bio: "I'm a full stack developer with five years of experience turning complex product ideas into fast, reliable web applications. From React front ends to Node.js APIs, I build software that people actually enjoy using.",
}

export const services = [
  {
    icon: 'code',
    title: 'Web Development',
    description:
      'Custom websites and web applications built with the latest technologies.',
  },
  {
    icon: 'mobile',
    title: 'Responsive Design',
    description:
      'Mobile-first designs that look great on all devices and screen sizes.',
  },
  {
    icon: 'gauge',
    title: 'Performance Optimization',
    description:
      'Improve website speed and performance for better SEO and user experience.',
  },
  {
    icon: 'shield',
    title: 'Website Maintenance',
    description:
      'Ongoing support and maintenance to keep your website running smoothly.',
  },
]

export const stats = [
  { icon: 'briefcase', label: '5+ Years of Experience' },
  { icon: 'sparkles', label: 'Available for Freelance' },
  { icon: 'folder', label: '50+ Projects Completed' },
  { icon: 'globe', label: 'Clients Worldwide' },
]

export const contactDetails = [
  { icon: 'pin', label: 'Location', value: 'Toronto, Canada' },
  { icon: 'mail', label: 'Email', value: 'hello@jamescarter.dev', href: 'mailto:hello@jamescarter.dev' },
  { icon: 'phone', label: 'Phone', value: '+1 (647) 123-4567', href: 'tel:+16471234567' },
  { icon: 'globe', label: 'Languages', value: 'English, French' },
]

export const brands = ['Shopify', 'Google', 'Airbnb', 'Microsoft']

export const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web Apps' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'dashboard', label: 'Dashboards' },
]

export const projects = [
  {
    id: 'ecommerce',
    title: 'E-Commerce Platform',
    category: 'ecommerce',
    image: '/images/project-ecommerce.jpg',
    tags: ['Shopify', 'React', 'Node.js'],
    summary:
      'A headless storefront for a multi-brand retailer, running on the Shopify Storefront API with a custom React cart and a Node.js fulfillment service.',
    role: 'Lead Full Stack Developer',
    year: '2024',
    highlights: [
      'Cut checkout drop-off by 32% with a rebuilt three-step flow.',
      'Handles 12k orders a month across four storefronts.',
      'Lighthouse performance score of 98 on mobile.',
    ],
    link: '#projects',
  },
  {
    id: 'realestate',
    title: 'Real Estate Website',
    category: 'web',
    image: '/images/project-realestate.jpg',
    tags: ['Next.js', 'Tailwind CSS'],
    summary:
      'A listings platform for a boutique Toronto brokerage, with map-based search, saved searches and instant enquiry routing for agents.',
    role: 'Front End Developer',
    year: '2024',
    highlights: [
      'Static-first Next.js architecture with sub-second page loads.',
      'Map search over 2,400 listings with server-side filtering.',
      'Doubled qualified enquiries in the first quarter.',
    ],
    link: '#projects',
  },
  {
    id: 'dashboard',
    title: 'Business Dashboard',
    category: 'dashboard',
    image: '/images/project-dashboard.jpg',
    tags: ['Vue.js', 'Laravel', 'MySQL'],
    summary:
      'An operations dashboard for a logistics company: revenue reporting, driver performance and live delivery tracking in a single workspace.',
    role: 'Full Stack Developer',
    year: '2023',
    highlights: [
      'Replaced eleven spreadsheets with one live workspace.',
      'Reporting queries tuned to stay under 200ms at 3M rows.',
      'Role-based access for dispatch, finance and management.',
    ],
    link: '#projects',
  },
]

export const posts = [
  {
    title: 'Designing APIs you will not hate in six months',
    date: 'Nov 12, 2024',
    readTime: '7 min read',
    excerpt:
      'Versioning, idempotency and the small contracts that keep a backend pleasant to live with.',
  },
  {
    title: 'The performance budget every React app should ship with',
    date: 'Oct 03, 2024',
    readTime: '5 min read',
    excerpt:
      'A practical budget for bundle size, hydration and images — and how to keep it enforced in CI.',
  },
  {
    title: 'From spreadsheet to dashboard: a migration story',
    date: 'Aug 21, 2024',
    readTime: '9 min read',
    excerpt:
      'What it actually takes to move an operations team off eleven spreadsheets without breaking their week.',
  },
]

export const socials = [
  { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/jamescarter' },
  { icon: 'github', label: 'GitHub', href: 'https://github.com/jamescarter' },
  { icon: 'x', label: 'Twitter / X', href: 'https://x.com/jamescarter' },
]
