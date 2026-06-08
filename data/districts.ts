export const siteConfig = {
  name: 'Site For Your Business',
  phone: '+48 700 123 456',
  phoneRaw: '+48700123456',
  email: 'hello@siteforyourbusiness.pl',
  social: {
    telegram: 'https://t.me/siteforyourbusiness',
    whatsapp: 'https://wa.me/48700123456',
    viber: 'viber://chat?number=48700123456',
    instagram: 'https://instagram.com/siteforyourbusiness',
    facebook: 'https://facebook.com/siteforyourbusiness'
  }
} as const

export const cities = {
  pl: 'Warszawa',
  uk: 'Lviv'
} as const

export const heroFeatures = [
  { key: 'timeline', icon: 'clock' },
  { key: 'responsive', icon: 'device' },
  { key: 'seo', icon: 'search' },
  { key: 'support', icon: 'shield' }
] as const

export const problemItems = [
  { key: 'visibility', icon: 'search' },
  { key: 'reviews', icon: 'star' },
  { key: 'location', icon: 'map' },
  { key: 'competitors', icon: 'users' }
] as const

export const portfolioItems = [
  {
    id: 'macarons',
    image: '/images/portfolio/macarons.png',
    url: 'https://cv-makaruns.vercel.app',
    features: ['flavors', 'orders', 'design']
  },
  {
    id: 'ewakuator',
    image: '/images/portfolio/ewakuator.png',
    url: 'https://ewakuator-warszawa.vercel.app',
    features: ['contact', 'pricing', 'coverage']
  },
  {
    id: 'delivery',
    image: '/images/portfolio/delivery.png',
    url: 'https://cv-delivery-two.vercel.app',
    features: ['calculator', 'services', 'stats']
  },
  {
    id: 'carCleaning',
    image: '/images/portfolio/car-cleaning.png',
    url: 'https://cv-car-cleaning.vercel.app',
    features: ['booking', 'gallery', 'brands']
  }
] as const

export const processSteps = [
  { key: 'consultation', number: '01', icon: 'chat' },
  { key: 'design', number: '02', icon: 'palette' },
  { key: 'launch', number: '03', icon: 'rocket' }
] as const

export const featureItems = [
  { key: 'fast', icon: 'rocket' },
  { key: 'responsive', icon: 'device' },
  { key: 'seo', icon: 'search' },
  { key: 'analytics', icon: 'chart' },
  { key: 'support', icon: 'wrench' },
  { key: 'simple', icon: 'check' }
] as const

export const reviews = [
  {
    id: 'review-1',
    avatar: '/images/avatars/avatar-1.png',
    rating: 5
  },
  {
    id: 'review-2',
    avatar: '/images/avatars/avatar-2.png',
    rating: 5
  },
  {
    id: 'review-3',
    avatar: '/images/avatars/avatar-3.png',
    rating: 5
  }
] as const

export const pricingPlans = [
  {
    id: 'start',
    price: 300,
    popular: false,
    features: ['pages', 'responsive', 'contact', 'seo', 'support']
  },
  {
    id: 'business',
    price: 600,
    popular: true,
    features: ['pages', 'responsive', 'contact', 'seo', 'blog', 'analytics', 'support']
  },
  {
    id: 'store',
    price: 1000,
    popular: false,
    features: ['pages', 'responsive', 'contact', 'seo', 'blog', 'analytics', 'ecommerce', 'support']
  }
] as const

export const navLinks = [
  { key: 'home', to: 'index', hash: '' },
  { key: 'portfolio', to: 'index', hash: '#portfolio' },
  { key: 'services', to: 'index', hash: '#services' },
  { key: 'about', to: 'index', hash: '#about' },
  { key: 'reviews', to: 'index', hash: '#reviews' },
  { key: 'contact', to: 'kontakt', hash: '' }
] as const
