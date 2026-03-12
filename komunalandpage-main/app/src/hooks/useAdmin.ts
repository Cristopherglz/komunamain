import { useState, useEffect } from 'react';
import type { AdminData, Product, PortfolioItem, Service, TeamMember, SiteContent } from '@/types';

const DEFAULT_ADMIN: AdminData = {
  username: 'admin',
  password: 'komuna2024',
  socialLinks: {
    instagram: 'https://instagram.com/komuna',
    facebook: 'https://facebook.com/komuna',
    tiktok: 'https://tiktok.com/@komuna',
    behance: 'https://behance.net/komuna',
    linkedin: 'https://linkedin.com/company/komuna',
  },
};

const DEFAULT_SITE_CONTENT: SiteContent = {
  hero: {
    headline: 'Transformamos ideas en experiencias digitales que inspiran y trascienden.',
    subheadline: 'Diseño, arte, tecnología y comunicación, todo en un solo lugar.',
    ctaText: 'Conocé nuestros proyectos',
  },
  about: {
    title: 'Mucho más que un estudio de diseño',
    description: 'Somos un laboratorio creativo que conecta marcas con personas. Combinamos diseño, arte, tecnología y comunicación para crear experiencias digitales que trascienden.',
    secondaryText: 'Desde Posadas, Misiones, trabajamos con clientes de toda Argentina y el mundo, llevando cada proyecto al siguiente nivel con pasión, creatividad y compromiso.',
  },
  history: {
    title: 'De Posadas al Mundo',
    subtitle: 'Un recorrido de pasión, crecimiento y compromiso con la excelencia creativa',
    milestones: [
      { year: '2000', title: 'El Comienzo', description: 'Nuestro estudio nace como un pequeño espacio de diseño en Posadas, Misiones, con la visión de crear diseño de calidad para empresas locales.' },
      { year: '2007', title: 'Expansión de Servicios', description: 'Incorporamos desarrollo web y community management, convirtiéndonos en un estudio multidisciplinario.' },
      { year: '2018', title: 'Productora Audiovisual', description: 'Ampliamos nuestras capacidades con equipamiento profesional de video y fotografía.' },
      { year: '2023', title: 'Registro de Marcas', description: 'Sumamos el servicio de registro de marcas para ofrecer protección integral a nuestros clientes.' },
      { year: '2026', title: 'Komuna Hoy', description: 'Somos un equipo de 8 profesionales apasionados, con más de 150 proyectos completados y clientes en el mundo.' },
    ],
  },
  services: {
    title: 'Soluciones Creativas',
    subtitle: 'Un ecosistema completo de servicios creativos para impulsar tu marca',
  },
  team: {
    title: 'Talentos Apasionados',
    subtitle: 'Un ecosistema creativo que trabaja colaborativamente para soluciones integrales',
  },
  kioskito: {
    bannerImage: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&h=600&fit=crop',
    bannerLink: 'https://komunacreativa/kioskito.com',
    title: 'Kioskito de Diseño',
    subtitle: 'Ilustraciones digitales, objetos gráficos descargables y merchandising creativo',
    ctaText: 'Explorá el Kioskito',
  },
  objetivos: {
    title: 'Objetivos y Filosofía',
    items: [
      { text: 'Ser referente regional en creación digital integral.' },
      { text: 'Generar una red colaborativa de talentos.' },
      { text: 'Potenciar la comercialización de productos creativos.' },
    ],
  },
  publico: {
    title: '¿Para quién trabajamos?',
    subtitle: 'Nuestro público objetivo',
    segments: [
      { title: 'Empresas y PYMEs', description: 'Digitalizadas y en crecimiento' },
      { title: 'Profesionales', description: 'Y emprendedores' },
      { title: 'Instituciones', description: 'Culturales y educativas' },
      { title: 'Músicos y Bandas', description: 'Que buscan destacar' },
      { title: 'Público General', description: 'Interesado en creatividad' },
    ],
  },
  impacto: {
    title: 'Potenciamos el ecosistema creativo local',
    subtitle: 'Nuestro impacto en números',
    stats: [
      { number: '+150', label: 'Proyectos' },
      { number: '8', label: 'Colaboradores' },
      { number: '+500', label: 'Productos' },
    ],
    closingText: 'Somos el puente entre creatividad, tecnología y estrategia para marcas que quieren trascender.',
  },
  portfolio: {
    title: 'Casos de Éxito',
    subtitle: 'Proyectos que demuestran nuestra pasión por la excelencia creativa',
    ctaText: 'Trabajemos juntos',
  },
  contact: {
    title: 'Trabajemos juntos',
    subtitle: 'Estamos listos para transformar tu visión en realidad. Contáctanos y descubre cómo podemos ayudarte.',
    whatsappLink: 'https://api.whatsapp.com/send/?phone=5493764676768&text&type=phone_number&app_absent=0&utm_source=ig',
    email: 'hola@komuna.studio',
    phone: '+54 376 467-6768',
    address: 'Posadas, Misiones, Argentina',
  },
  footer: {
    description: 'Laboratorio creativo que conecta marcas con personas. Diseño, arte, tecnología y comunicación en un solo lugar.',
  },
  logo: {
    image: '',
    text: 'Komuna',
  },
};

const DEFAULT_SERVICES: Service[] = [
  {
    id: '1',
    icon: 'Palette',
    title: 'Diseño gráfico y digital',
    description: 'Creamos identidades visuales únicas que capturan la esencia de tu marca.',
    features: ['Branding e Identidad', 'Piezas Gráficas', 'Diseño Editorial', 'Packaging'],
  },
  {
    id: '2',
    icon: 'Brush',
    title: 'Arte e ilustración',
    description: 'Ilustraciones y arte digital que dan vida a tus ideas.',
    features: ['Ilustración Digital', 'Arte Conceptual', 'Vectorización', 'Arte para Redes'],
  },
  {
    id: '3',
    icon: 'Code2',
    title: 'Desarrollo web',
    description: 'Sitios responsivos y conversion-friendly que conectan con tu audiencia.',
    features: ['Webs Corporativas', 'E-commerce', 'Landing Pages', 'Apps Web'],
  },
  {
    id: '4',
    icon: 'Share2',
    title: 'Gestión de redes sociales',
    description: 'Estrategia, contenidos y community management profesional.',
    features: ['Estrategia de Contenido', 'Community Manager', 'Análisis de Métricas', 'Campañas Paid'],
  },
  {
    id: '5',
    icon: 'TrendingUp',
    title: 'Marketing digital',
    description: 'Posicionamiento, campañas y publicidad online efectiva.',
    features: ['SEO/SEM', 'Google Ads', 'Meta Ads', 'Email Marketing'],
  },
  {
    id: '6',
    icon: 'Camera',
    title: 'Producción audiovisual y digital',
    description: 'Foto, video, animación y sonido de alta calidad.',
    features: ['Fotografía Profesional', 'Video Corporativo', 'Motion Graphics', 'Animación'],
  },
  {
    id: '7',
    icon: 'Music',
    title: 'Producción musical',
    description: 'Grabación, mezcla y edición de audio profesional.',
    features: ['Grabación', 'Mezcla', 'Mastering', 'Diseño de Sonido'],
  },
  {
    id: '8',
    icon: 'BadgeCheck',
    title: 'Registro de marca',
    description: 'Protección integral de tu marca y propiedad intelectual.',
    features: ['Búsqueda de Antecedentes', 'Trámites INPI', 'Renovaciones', 'Asesoría Legal'],
  },
];

const DEFAULT_TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Lic. Edith Espíndola',
    role: 'Directora Creativa',
    specialty: 'Conceptualización estratégica | Supervisión creativa integral',
    description: 'Líder visionaria con más de 20 años de experiencia en dirección creativa.',
    image: '/team-edith.png',
  },
  {
    id: '2',
    name: 'Mariela Rey',
    role: 'Diseñadora Gráfica',
    specialty: 'Gestión y Desarrollo de Marca | Dirección de Arte | Ilustración',
    description: 'Especialista en branding con un enfoque artístico único.',
    image: '/team-mariela.png',
  },
  {
    id: '3',
    name: 'Karen Mantulak',
    role: 'Diseñadora Gráfica',
    specialty: 'Brand Manager | Community Manager | Estrategia y Desarrollo de Contenidos',
    description: 'Experta en construir marcas sólidas en el entorno digital.',
    image: '/team-karen.png',
  },
  {
    id: '4',
    name: 'Hugo Dartois',
    role: 'Productor Musical y Sonidista',
    specialty: 'Producción sonora | Diseño de sonido | Postproducción de audio',
    description: 'Creador de paisajes sonoros que potencian cada proyecto.',
    image: '/team-hugo.png',
  },
  {
    id: '5',
    name: 'Cristopher González',
    role: 'Desarrollador Web & App | Abogado',
    specialty: 'Desarrollo y arquitectura web | Asesoramiento legal | Gestión de marcas',
    description: 'Fusión perfecta entre tecnología y conocimiento legal.',
    image: '/team-cristopher.png',
  },
  {
    id: '6',
    name: 'Daiana Svancara',
    role: 'Diseñadora Gráfica',
    specialty: 'Diseño digital | Community Manager',
    description: 'Apasionada por el diseño digital y la gestión de comunidades.',
    image: '/team-daiana.png',
  },
  {
    id: '7',
    name: 'Ana Martens',
    role: 'Content Creator',
    specialty: 'Redacción creativa | Fotografía | Producción audiovisual',
    description: 'Creadora de contenido que cuenta historias visuales impactantes.',
    image: '/team-ana.png',
  },
];

// Helper function to convert file to base64
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
  });
}

export function useAdmin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminData, setAdminData] = useState<AdminData>(DEFAULT_ADMIN);
  const [siteContent, setSiteContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [products, setProducts] = useState<Product[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [services, setServices] = useState<Service[]>(DEFAULT_SERVICES);
  const [team, setTeam] = useState<TeamMember[]>(DEFAULT_TEAM);

  useEffect(() => {
    const storedAdmin = localStorage.getItem('komuna_admin');
    const storedSiteContent = localStorage.getItem('komuna_site_content');
    const storedProducts = localStorage.getItem('komuna_products');
    const storedPortfolio = localStorage.getItem('komuna_portfolio');
    const storedServices = localStorage.getItem('komuna_services');
    const storedTeam = localStorage.getItem('komuna_team');

    if (storedAdmin) {
      const parsed = JSON.parse(storedAdmin);
      // Asegurar que tenga username (para compatibilidad con datos antiguos)
      if (!parsed.username) {
        parsed.username = DEFAULT_ADMIN.username;
      }
      setAdminData(parsed);
    }
    if (storedSiteContent) setSiteContent(JSON.parse(storedSiteContent));
    if (storedProducts) setProducts(JSON.parse(storedProducts));
    if (storedPortfolio) setPortfolio(JSON.parse(storedPortfolio));
    if (storedServices) setServices(JSON.parse(storedServices));
    if (storedTeam) setTeam(JSON.parse(storedTeam));
  }, []);

  const login = (username: string, password: string): boolean => {
    if (username === adminData.username && password === adminData.password) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const changePassword = (newPassword: string) => {
    const updated = { ...adminData, password: newPassword };
    setAdminData(updated);
    localStorage.setItem('komuna_admin', JSON.stringify(updated));
  };

  const changeUsername = (newUsername: string) => {
    const updated = { ...adminData, username: newUsername };
    setAdminData(updated);
    localStorage.setItem('komuna_admin', JSON.stringify(updated));
  };

  const updateSocialLinks = (links: AdminData['socialLinks']) => {
    const updated = { ...adminData, socialLinks: links };
    setAdminData(updated);
    localStorage.setItem('komuna_admin', JSON.stringify(updated));
  };

  // Site Content
  const updateSiteContent = (section: keyof SiteContent, content: Partial<SiteContent[keyof SiteContent]>) => {
    const updated = { ...siteContent, [section]: { ...siteContent[section], ...content } };
    setSiteContent(updated);
    localStorage.setItem('komuna_site_content', JSON.stringify(updated));
  };

  const updateHeroContent = (content: Partial<SiteContent['hero']>) => {
    updateSiteContent('hero', content);
  };

  const updateAboutContent = (content: Partial<SiteContent['about']>) => {
    updateSiteContent('about', content);
  };

  const updateHistoryContent = (content: Partial<SiteContent['history']>) => {
    updateSiteContent('history', content);
  };

  const updateKioskitoContent = (content: Partial<SiteContent['kioskito']>) => {
    updateSiteContent('kioskito', content);
  };

  const updateContactContent = (content: Partial<SiteContent['contact']>) => {
    updateSiteContent('contact', content);
  };

  const updateFooterContent = (content: Partial<SiteContent['footer']>) => {
    updateSiteContent('footer', content);
  };

  const updateLogo = (logo: Partial<SiteContent['logo']>) => {
    updateSiteContent('logo', logo);
  };

  // Services
  const addService = (service: Omit<Service, 'id'>) => {
    const newService: Service = {
      ...service,
      id: crypto.randomUUID(),
    };
    const updated = [...services, newService];
    setServices(updated);
    localStorage.setItem('komuna_services', JSON.stringify(updated));
  };

  const updateService = (id: string, service: Partial<Service>) => {
    const updated = services.map(s => s.id === id ? { ...s, ...service } : s);
    setServices(updated);
    localStorage.setItem('komuna_services', JSON.stringify(updated));
  };

  const deleteService = (id: string) => {
    const updated = services.filter(s => s.id !== id);
    setServices(updated);
    localStorage.setItem('komuna_services', JSON.stringify(updated));
  };

  // Team
  const addTeamMember = (member: Omit<TeamMember, 'id'>) => {
    const newMember: TeamMember = {
      ...member,
      id: crypto.randomUUID(),
    };
    const updated = [...team, newMember];
    setTeam(updated);
    localStorage.setItem('komuna_team', JSON.stringify(updated));
  };

  const updateTeamMember = (id: string, member: Partial<TeamMember>) => {
    const updated = team.map(t => t.id === id ? { ...t, ...member } : t);
    setTeam(updated);
    localStorage.setItem('komuna_team', JSON.stringify(updated));
  };

  const deleteTeamMember = (id: string) => {
    const updated = team.filter(t => t.id !== id);
    setTeam(updated);
    localStorage.setItem('komuna_team', JSON.stringify(updated));
  };

  // Portfolio
  const addPortfolioItem = (item: Omit<PortfolioItem, 'id' | 'createdAt'>) => {
    const newItem: PortfolioItem = {
      ...item,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    const updated = [...portfolio, newItem];
    setPortfolio(updated);
    localStorage.setItem('komuna_portfolio', JSON.stringify(updated));
  };

  const updatePortfolioItem = (id: string, item: Partial<PortfolioItem>) => {
    const updated = portfolio.map(p => p.id === id ? { ...p, ...item } : p);
    setPortfolio(updated);
    localStorage.setItem('komuna_portfolio', JSON.stringify(updated));
  };

  const deletePortfolioItem = (id: string) => {
    const updated = portfolio.filter(p => p.id !== id);
    setPortfolio(updated);
    localStorage.setItem('komuna_portfolio', JSON.stringify(updated));
  };

  // Reset to defaults
  const resetAllData = () => {
    if (confirm('¿Estás seguro de que querés restablecer todos los datos a los valores predeterminados?')) {
      localStorage.removeItem('komuna_site_content');
      localStorage.removeItem('komuna_services');
      localStorage.removeItem('komuna_team');
      localStorage.removeItem('komuna_portfolio');
      localStorage.removeItem('komuna_products');
      setSiteContent(DEFAULT_SITE_CONTENT);
      setServices(DEFAULT_SERVICES);
      setTeam(DEFAULT_TEAM);
      setPortfolio([]);
      setProducts([]);
    }
  };

  return {
    isAuthenticated,
    adminData,
    siteContent,
    products,
    portfolio,
    services,
    team,
    login,
    logout,
    changePassword,
    changeUsername,
    updateSocialLinks,
    updateSiteContent,
    updateHeroContent,
    updateAboutContent,
    updateHistoryContent,
    updateKioskitoContent,
    updateContactContent,
    updateFooterContent,
    updateLogo,
    addService,
    updateService,
    deleteService,
    addTeamMember,
    updateTeamMember,
    deleteTeamMember,
    addPortfolioItem,
    updatePortfolioItem,
    deletePortfolioItem,
    resetAllData,
    fileToBase64,
  };
}
