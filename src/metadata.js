// @project
import branding from '@/branding.json';
import { PAGE_PATH, SECTION_PATH } from '@/path';

/***************************  SEO METADATA - MAIN LAYOUT  ***************************/

const title = `${branding.brandName} ${branding.title}`;
const description = `Portafolio profesional de Federico Gonzalez, desarrollador de software.`;

const ogCommonMetadata = {
  locale: 'es_ES',
  type: 'website',
  siteName: `${branding.brandName}`,
  images: '/assets/images/metadata/og.png' // recommended dimensions of 1200x630
};

export const mainMetadata = {
  title: {
    template: `%s | ${title}`,
    default: title
  },
  description,
  applicationName: title,
  keywords: [
    'Portfolio',
    'Portafolio',
    'Desarrollador Web',
    'Software Developer',
    'Federico Gonzalez',
    'React',
    'Next.js'
  ],
  creator: `${branding.company.name}`,
  metadataBase: new URL(process.env.NEXT_PUBLIC_METADATA_BASE || 'http://localhost:3000'),
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title,
    description,
    url: '/',
    ...ogCommonMetadata
  }
};

/***************************  SEO METADATA - SECTIONS  ***************************/

const genericPortfolioDescription = `Sección del portafolio de ${title}. Explora mis proyectos, habilidades y experiencia como desarrollador de software.`;

const sectionCommonMeta = { title: 'Secciones', description: genericPortfolioDescription };
const aboutPageCommonMeta = { title: 'Sobre Mi', description: genericPortfolioDescription };
const careerPageCommonMeta = { title: 'Carrera', description: genericPortfolioDescription };
const faqPageCommonMeta = { title: 'FAQ', description: genericPortfolioDescription };
const pricingPageCommonMeta = { title: 'Servicios', description: genericPortfolioDescription };
const comingSoonPageCommonMeta = { title: 'Próximamente', description: genericPortfolioDescription };
const privacyPolicyCommonMeta = { title: 'Privacidad', description: genericPortfolioDescription };
const contactUsCommonMeta = { title: 'Contacto', description: genericPortfolioDescription };
const error404PageCommonMeta = { title: 'Error 404', description: 'Página no encontrada' };
const error500PageCommonMeta = { title: 'Error 500', description: 'Error del servidor' };
const underMaintenanceCommonMeta = { title: 'En Mantenimiento', description: 'Sitio en mantenimiento' };

export const SEO_CONTENT = {
  section: { ...sectionCommonMeta, openGraph: { ...sectionCommonMeta, ...ogCommonMetadata, url: SECTION_PATH } },
  aboutPage: { ...aboutPageCommonMeta, openGraph: { ...aboutPageCommonMeta, ...ogCommonMetadata, url: PAGE_PATH.aboutPage } },
  careerPage: { ...careerPageCommonMeta, openGraph: { ...careerPageCommonMeta, ...ogCommonMetadata, url: PAGE_PATH.careerPage } },
  faqPage: { ...faqPageCommonMeta, openGraph: { ...faqPageCommonMeta, ...ogCommonMetadata, url: PAGE_PATH.faqPage } },
  pricingPage: { ...pricingPageCommonMeta, openGraph: { ...pricingPageCommonMeta, ...ogCommonMetadata, url: PAGE_PATH.pricingPage } },
  comingSoonPage: { ...comingSoonPageCommonMeta, openGraph: { ...comingSoonPageCommonMeta, ...ogCommonMetadata, url: PAGE_PATH.comingSoon } },
  privacyPolicy: { ...privacyPolicyCommonMeta, openGraph: { ...privacyPolicyCommonMeta, ...ogCommonMetadata, url: PAGE_PATH.privacyPolicyPage } },
  contactUs: { ...contactUsCommonMeta, openGraph: { ...contactUsCommonMeta, ...ogCommonMetadata, url: PAGE_PATH.contactPage } },
  error404Page: { ...error404PageCommonMeta, openGraph: { ...error404PageCommonMeta, ...ogCommonMetadata, url: PAGE_PATH.error404 } },
  error500Page: { ...error500PageCommonMeta, openGraph: { ...error500PageCommonMeta, ...ogCommonMetadata, url: PAGE_PATH.error500 } },
  underMaintenance: { ...underMaintenanceCommonMeta, openGraph: { ...underMaintenanceCommonMeta, ...ogCommonMetadata, url: PAGE_PATH.underMaintenance } },
  featurePage: { title: 'Habilidades', description: genericPortfolioDescription },
  blogPage: { title: 'Blog', description: genericPortfolioDescription },
  collaboratePage: { title: 'Colaborar', description: genericPortfolioDescription },
  solutionPage: { title: 'Soluciones', description: genericPortfolioDescription },

  // Blocks descriptions
  about: { title: 'Sobre Mi', description: genericPortfolioDescription },
  metrics: { title: 'Métricas', description: genericPortfolioDescription },
  forgotPassword: { title: 'Recuperar Contraseña', description: genericPortfolioDescription },
  login: { title: 'Login', description: genericPortfolioDescription },
  newPassword: { title: 'Nueva Contraseña', description: genericPortfolioDescription },
  otpVerification: { title: 'Verificación', description: genericPortfolioDescription },
  register: { title: 'Registro', description: genericPortfolioDescription },
  clientele: { title: 'Clientes', description: genericPortfolioDescription },
  blog: { title: 'Blog', description: genericPortfolioDescription },
  color: { title: 'Colores', description: genericPortfolioDescription },
  comingSoon: { title: 'Próximamente', description: genericPortfolioDescription },
  cookie: { title: 'Cookies', description: genericPortfolioDescription },
  cta: { title: 'Llamado a la Acción', description: genericPortfolioDescription },
  earlyAccess: { title: 'Acceso Anticipado', description: genericPortfolioDescription },
  error404: { title: 'Error 404', description: 'Página no encontrada' },
  error500: { title: 'Error 500', description: 'Error del servidor' },
  faq: { title: 'FAQ', description: genericPortfolioDescription },
  feature: { title: 'Características', description: genericPortfolioDescription },
  footer: { title: 'Footer', description: genericPortfolioDescription },
  gallery: { title: 'Galería', description: genericPortfolioDescription },
  hero: { title: 'Inicio', description: genericPortfolioDescription },
  icon: { title: 'Iconos', description: genericPortfolioDescription },
  integration: { title: 'Integraciones', description: genericPortfolioDescription },
  megaMenu: { title: 'Menú Principal', description: genericPortfolioDescription },
  navbar: { title: 'Navegación', description: genericPortfolioDescription },
  onBoard: { title: 'Bienvenida', description: genericPortfolioDescription },
  other: { title: 'Otros', description: genericPortfolioDescription },
  pricing: { title: 'Precios', description: genericPortfolioDescription },
  process: { title: 'Proceso', description: genericPortfolioDescription },
  smallHero: { title: 'Inicio', description: genericPortfolioDescription },
  team: { title: 'Equipo', description: genericPortfolioDescription },
  testimonial: { title: 'Testimonios', description: genericPortfolioDescription },
  termsCondition: { title: 'Términos', description: genericPortfolioDescription },
  topOffer: { title: 'Ofertas', description: genericPortfolioDescription },
  typography: { title: 'Tipografía', description: genericPortfolioDescription }
};
