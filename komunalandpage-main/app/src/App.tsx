import { useEffect, useRef, useState } from 'react';
import { 
  Palette, Share2, Code2, BadgeCheck, Video, Camera, Music, TrendingUp, Brush,
  ArrowRight, MapPin, Mail, Phone, Instagram, Linkedin, Facebook, Menu, X,
  Sparkles, Zap, Target, Users, ShoppingBag, Globe, Building2, GraduationCap,
  Mic2, Heart, Lightbulb, BarChart3, Lock, Plus, Trash2, Edit3, Save, LogOut,
  ExternalLink, ChevronLeft, Play, Settings, Upload
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { motion, useInView } from 'framer-motion';
import { useAdmin, fileToBase64 } from '@/hooks/useAdmin';
import type { PortfolioItem, Service, TeamMember, SiteContent } from '@/types';

// Icon mapping for dynamic icons
const iconMap: Record<string, React.ElementType> = {
  Palette, Share2, Code2, BadgeCheck, Video, Camera, Music, TrendingUp, Brush,
  Globe, Building2, GraduationCap, Mic2, Heart, Lightbulb, BarChart3
};

// Image Upload Component
function ImageUpload({ 
  value, 
  onChange, 
  label 
}: { 
  value: string; 
  onChange: (base64: string) => void; 
  label: string;
}) {
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const base64 = await fileToBase64(file);
        onChange(base64);
      } catch (error) {
        alert('Error al cargar la imagen');
      }
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm text-muted-foreground">{label}</label>
      <div className="flex items-center gap-4">
        {value && (
          <img src={value} alt="Preview" className="w-20 h-20 object-cover rounded-lg" />
        )}
        <label className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border/50 cursor-pointer hover:bg-secondary transition-colors">
          <Upload className="w-4 h-4" />
          <span className="text-sm">{value ? 'Cambiar imagen' : 'Subir imagen'}</span>
          <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
        </label>
        {value && (
          <button onClick={() => onChange('')} className="text-red-500 hover:text-red-400">
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

// Navigation Component
function Navigation({ 
  onAdminClick, 
  logo 
}: { 
  onAdminClick: () => void;
  logo: SiteContent['logo'];
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#hero' },
    { name: 'Nosotros', href: '#sobre' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Equipo', href: '#equipo' },
    { name: 'Kioskito', href: '#kioskito' },
    { name: 'Portafolio', href: '#portafolio' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'backdrop-blur-xl bg-background/80 border-b border-border/50' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#hero" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-purple flex items-center justify-center overflow-hidden">
              {logo.image ? (
                <img src={logo.image} alt="Logo" className="w-full h-full object-cover" />
              ) : (
                <span className="text-white font-bold text-xl">K</span>
              )}
            </div>
            <span className="text-xl font-bold text-white">{logo.text}</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} 
                className="text-sm text-muted-foreground hover:text-white transition-colors duration-300 relative group">
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Button 
              className="bg-gradient-purple hover:opacity-90 text-white rounded-full px-6"
              onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contactar
            </Button>
            <button onClick={onAdminClick} className="text-muted-foreground hover:text-white transition-colors">
              <Lock className="w-5 h-5" />
            </button>
          </div>

          <button className="md:hidden text-white p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
          className="md:hidden backdrop-blur-xl bg-background/95 border-b border-border">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} 
                className="block text-lg text-muted-foreground hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}>
                {link.name}
              </a>
            ))}
            <Button className="w-full bg-gradient-purple text-white rounded-full mt-4"
              onClick={() => { setIsMobileMenuOpen(false); document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' }); }}>
              Contactar
            </Button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

// Hero Section
function HeroSection({ content }: { content: SiteContent['hero'] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-dark" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(168, 85, 247, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.5) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} 
        transition={{ duration: 0.8 }} className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-purple mb-8">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm text-primary-foreground">Estudio Creativo en Posadas, Misiones</span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
          {content.headline}
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12">
          {content.subheadline}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="bg-gradient-purple hover:opacity-90 text-white rounded-full px-8 py-6 text-lg group"
            onClick={() => document.getElementById('portafolio')?.scrollIntoView({ behavior: 'smooth' })}>
            {content.ctaText}
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2">
          <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-1.5 h-1.5 rounded-full bg-primary" />
        </div>
      </motion.div>
    </section>
  );
}

// Sobre KOMUNA Section
function SobreSection({ content }: { content: SiteContent['about'] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const areas = [
    { icon: Palette, name: 'Diseño', color: 'from-violet-500 to-purple-600' },
    { icon: Brush, name: 'Arte', color: 'from-fuchsia-500 to-pink-600' },
    { icon: Code2, name: 'Tecnología', color: 'from-purple-500 to-indigo-600' },
    { icon: Share2, name: 'Comunicación', color: 'from-indigo-500 to-violet-600' },
  ];

  return (
    <section id="sobre" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-purple mb-6">
              <Target className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary-foreground">Sobre KOMUNA Creativa</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              <span className="text-white">{content.title}</span>
            </h2>
            
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              {content.description}
            </p>

            <p className="text-muted-foreground leading-relaxed">
              {content.secondaryText}
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-6">
            {areas.map((area, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} 
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="group relative p-8 rounded-2xl glass border border-border/50 hover:border-primary/50 transition-all duration-500">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${area.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <area.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">{area.name}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// History Section
function HistorySection({ content }: { content: SiteContent['history'] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="historia" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[150px]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
          className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-purple mb-6">
            <Target className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary-foreground">Nuestra Historia</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">{content.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {content.subtitle}
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary to-primary/50 hidden lg:block" />
          <div className="space-y-12 lg:space-y-0">
            {content.milestones.map((milestone, index) => (
              <motion.div key={index} initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }} 
                animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative lg:grid lg:grid-cols-2 lg:gap-16 ${index !== content.milestones.length - 1 ? 'lg:mb-16' : ''}`}>
                <div className={`${index % 2 === 0 ? 'lg:text-right lg:pr-16' : 'lg:col-start-2 lg:pl-16'}`}>
                  <div className="glass rounded-2xl p-8 border border-border/50 hover:border-primary/30 transition-colors">
                    <span className="inline-block px-4 py-1 rounded-full bg-primary/20 text-primary text-sm font-bold mb-4">{milestone.year}</span>
                    <h3 className="text-2xl font-bold text-white mb-3">{milestone.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
                <div className="hidden lg:flex absolute left-1/2 top-8 -translate-x-1/2">
                  <div className="w-4 h-4 rounded-full bg-primary glow-purple" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center">
          <div className="inline-flex items-center gap-8 glass rounded-2xl px-8 py-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-gradient">+150</div>
              <div className="text-sm text-muted-foreground">proyectos</div>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <div className="text-3xl font-bold text-gradient">+25</div>
              <div className="text-sm text-muted-foreground">años</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Services Section
function ServicesSection({ 
  content, 
  services 
}: { 
  content: SiteContent['services'];
  services: Service[];
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState('todos');

  const filters = [
    { id: 'todos', label: 'Todos' },
    { id: 'branding', label: 'Branding' },
    { id: 'digital', label: 'Digital' },
    { id: 'audiovisual', label: 'Audiovisual' },
    { id: 'musica', label: 'Música' },
  ];

  const getServiceCategory = (title: string): string => {
    if (title.includes('Diseño') || title.includes('Arte')) return 'branding';
    if (title.includes('web') || title.includes('redes') || title.includes('Marketing')) return 'digital';
    if (title.includes('audiovisual')) return 'audiovisual';
    if (title.includes('musical')) return 'musica';
    return 'todos';
  };

  const filteredServices = filter === 'todos' ? services : services.filter(s => getServiceCategory(s.title) === filter);

  return (
    <section id="servicios" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
          className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-purple mb-6">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary-foreground">Nuestros Servicios</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">{content.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {content.subtitle}
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((f) => (
            <button key={f.id} onClick={() => setFilter(f.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === f.id 
                  ? 'bg-gradient-purple text-white' 
                  : 'glass text-muted-foreground hover:text-white hover:border-primary/50'
              }`}>
              {f.label}
            </button>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Palette;
            return (
              <motion.div key={service.id} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} 
                transition={{ duration: 0.6, delay: index * 0.1 }} className="group relative">
                <div className="relative h-full p-6 rounded-2xl glass border border-border/50 hover:border-primary/50 transition-all duration-500 hover:glow-purple overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                  <ul className="space-y-1">
                    {service.features.slice(0, 3).map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2 text-xs text-muted-foreground/80">
                        <div className="w-1 h-1 rounded-full bg-primary" />{feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Team Section
function TeamSection({ 
  content, 
  team 
}: { 
  content: SiteContent['team'];
  team: TeamMember[];
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="equipo" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-purple mb-6">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary-foreground">Equipo Interdisciplinario</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">{content.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {content.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <motion.div key={member.id} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} 
              transition={{ duration: 0.6, delay: index * 0.1 }} className="group">
              <div className="relative overflow-hidden rounded-2xl glass border border-border/50 hover:border-primary/50 transition-all">
                <div className="relative h-64 overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-lg font-bold text-white">{member.name}</h3>
                    <p className="text-primary text-sm font-medium">{member.role}</p>
                  </div>
                </div>
                <div className="p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-xs text-primary mb-2">{member.specialty}</p>
                  <p className="text-sm text-muted-foreground">{member.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Kioskito Section (Banner)
function KioskitoSection({ content }: { content: SiteContent['kioskito'] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="kioskito" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[150px]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
          className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-purple mb-6">
            <ShoppingBag className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary-foreground">Tienda Online</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">{content.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            {content.subtitle}
          </p>
        </motion.div>

        {/* Banner */}
        <motion.a 
          href={content.bannerLink}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 40 }} 
          animate={isInView ? { opacity: 1, y: 0 } : {}} 
          transition={{ duration: 0.8, delay: 0.2 }}
          className="block relative group overflow-hidden rounded-3xl"
        >
          <div className="relative h-[400px] md:h-[500px]">
            <img 
              src={content.bannerImage} 
              alt="Kioskito de Diseño" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
            <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/30 transition-colors" />
            
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mb-6"
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-purple flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <ShoppingBag className="w-10 h-10 text-white" />
                </div>
              </motion.div>
              
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Explorá nuestro Kioskito
              </h3>
              
              <p className="text-lg text-white/80 max-w-xl mb-8">
                Descubrí ilustraciones digitales, objetos gráficos descargables y merchandising creativo
              </p>
              
              <Button 
                size="lg"
                className="bg-white text-primary hover:bg-white/90 rounded-full px-8 py-6 text-lg font-semibold group/btn"
              >
                {content.ctaText}
                <ExternalLink className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </motion.a>
      </div>
    </section>
  );
}

// Objetivos Section
function ObjetivosSection({ content }: { content: SiteContent['objetivos'] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const icons = [Globe, Users, ShoppingBag];

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-purple mb-6">
            <Lightbulb className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary-foreground">Filosofía</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">{content.title}</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {content.items.map((item, index) => {
            const IconComponent = icons[index] || Lightbulb;
            return (
              <motion.div key={index} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} 
                transition={{ duration: 0.6, delay: index * 0.15 }} className="group">
                <div className="relative p-8 rounded-2xl glass border border-border/50 hover:border-primary/50 transition-all text-center">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-lg text-white font-medium">{item.text}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Publico Objetivo Section
function PublicoSection({ content }: { content: SiteContent['publico'] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const iconMap: Record<string, React.ElementType> = {
    'Empresas y PYMEs': Building2,
    'Profesionales': Users,
    'Instituciones': GraduationCap,
    'Músicos y Bandas': Mic2,
    'Público General': Heart,
  };

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-purple mb-6">
            <Target className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary-foreground">Público Objetivo</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">{content.title}</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          {content.segments.map((segment, index) => {
            const IconComponent = iconMap[segment.title] || Users;
            return (
              <motion.div key={index} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} 
                transition={{ duration: 0.6, delay: index * 0.1 }} className="group">
                <div className="relative p-6 rounded-2xl glass border border-border/50 hover:border-primary/50 transition-all text-center h-full">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-600/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-gradient-to-br group-hover:from-violet-500 group-hover:to-purple-600 transition-all">
                    <IconComponent className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">{segment.title}</h3>
                  <p className="text-xs text-muted-foreground">{segment.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Impacto Section
function ImpactoSection({ content }: { content: SiteContent['impacto'] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-primary/15 rounded-full blur-[150px]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-purple mb-6">
            <BarChart3 className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary-foreground">Impacto</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">{content.title}</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {content.stats.map((stat, index) => (
            <motion.div key={index} initial={{ opacity: 0, scale: 0.8 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} 
              transition={{ duration: 0.6, delay: index * 0.15 }} className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-gradient mb-2">{stat.number}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center max-w-3xl mx-auto">
          <p className="text-2xl md:text-3xl font-bold text-white leading-relaxed">
            "{content.closingText}"
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Portfolio Section
function PortfolioSection({ 
  content, 
  portfolio 
}: { 
  content: SiteContent['portfolio'];
  portfolio: PortfolioItem[];
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  return (
    <section id="portafolio" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[150px]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-purple mb-6">
            <Camera className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary-foreground">Portafolio</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">{content.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {content.subtitle}
          </p>
        </motion.div>

        {portfolio.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((item, index) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} 
                transition={{ duration: 0.6, delay: index * 0.1 }} className="group cursor-pointer"
                onClick={() => setSelectedItem(item)}>
                <div className="relative overflow-hidden rounded-2xl glass border border-border/50 hover:border-primary/50 transition-all">
                  <div className="relative h-64 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                    {item.videoUrl && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-primary/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play className="w-6 h-6 text-white ml-1" />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {item.services.slice(0, 3).map((service, i) => (
                        <span key={i} className="px-2 py-1 rounded-full bg-primary/20 text-primary text-xs">{service}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} 
            className="text-center py-16 glass rounded-2xl">
            <Camera className="w-16 h-16 text-primary/50 mx-auto mb-4" />
            <p className="text-muted-foreground">Próximamente proyectos destacados</p>
          </motion.div>
        )}

        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-12">
          <Button className="bg-gradient-purple hover:opacity-90 text-white rounded-full px-8"
            onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}>
            {content.ctaText}
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </motion.div>
      </div>

      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-2xl bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-white">{selectedItem?.title}</DialogTitle>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-4">
              <img src={selectedItem.image} alt={selectedItem.title} className="w-full h-64 object-cover rounded-xl" />
              <p className="text-muted-foreground">{selectedItem.description}</p>
              <div>
                <h4 className="text-sm font-semibold text-white mb-2">Servicios aplicados:</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedItem.services.map((service, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm">{service}</span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white mb-2">Resultados:</h4>
                <p className="text-muted-foreground">{selectedItem.results}</p>
              </div>
              {selectedItem.link && (
                <a href={selectedItem.link} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:underline">
                  Ver proyecto <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

// Contact Section
function ContactSection({ 
  content,
  socialLinks 
}: { 
  content: SiteContent['contact'];
  socialLinks: { instagram: string; facebook: string; tiktok: string; behance: string; linkedin: string };
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contacto" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background to-secondary/50" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/15 rounded-full blur-[150px]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-purple mb-6">
              <Mail className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary-foreground">Contacto</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-white">{content.title}</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-10">
              {content.subtitle}
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Ubicación</p>
                  <p className="text-white font-medium">{content.address}</p>
                </div>
              </div>

              <a href={`mailto:${content.email}`} className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="text-white font-medium">{content.email}</p>
                </div>
              </a>

              <a href={content.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">WhatsApp</p>
                  <p className="text-white font-medium">{content.phone}</p>
                </div>
              </a>
            </div>

            <div className="flex gap-4 mt-10">
              <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl glass flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl glass flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl glass flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Linkedin className="w-5 h-5 text-white" />
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="glass rounded-3xl p-8 md:p-10 border border-border/50">
              <h3 className="text-2xl font-bold text-white mb-6">Envianos un mensaje</h3>
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); window.open(content.whatsappLink, '_blank'); }}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Nombre</label>
                    <Input type="text" placeholder="Tu nombre" className="bg-secondary/50 border-border/50" />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Email</label>
                    <Input type="email" placeholder="tu@email.com" className="bg-secondary/50 border-border/50" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Servicio de Interés</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border/50 text-white">
                    <option value="">Selecciona un servicio</option>
                    <option value="diseno">Diseño Gráfico</option>
                    <option value="web">Desarrollo Web</option>
                    <option value="redes">Community Manager</option>
                    <option value="audiovisual">Producción Audiovisual</option>
                    <option value="musical">Producción Musical</option>
                    <option value="marcas">Registro de Marcas</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Mensaje</label>
                  <Textarea rows={4} placeholder="Contanos sobre tu proyecto..." className="bg-secondary/50 border-border/50 resize-none" />
                </div>
                <Button type="submit" className="w-full bg-gradient-purple hover:opacity-90 text-white rounded-xl py-6">
                  Enviar por WhatsApp
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer({ 
  content,
  socialLinks,
  logo
}: { 
  content: SiteContent['footer'];
  socialLinks: { instagram: string; facebook: string; tiktok: string; behance: string; linkedin: string };
  logo: SiteContent['logo'];
}) {
  return (
    <footer className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-purple flex items-center justify-center overflow-hidden">
                {logo.image ? (
                  <img src={logo.image} alt="Logo" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-white font-bold text-xl">K</span>
                )}
              </div>
              <span className="text-xl font-bold text-white">{logo.text}</span>
            </div>
            <p className="text-muted-foreground max-w-md mb-6">
              {content.description}
            </p>
            <div className="flex gap-4">
              <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg glass flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg glass flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg glass flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Linkedin className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Enlaces</h4>
            <ul className="space-y-3">
              <li><a href="#hero" className="text-muted-foreground hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#sobre" className="text-muted-foreground hover:text-white transition-colors">Nosotros</a></li>
              <li><a href="#servicios" className="text-muted-foreground hover:text-white transition-colors">Servicios</a></li>
              <li><a href="#equipo" className="text-muted-foreground hover:text-white transition-colors">Equipo</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Servicios</h4>
            <ul className="space-y-3">
              <li><span className="text-muted-foreground">Diseño Gráfico</span></li>
              <li><span className="text-muted-foreground">Desarrollo Web</span></li>
              <li><span className="text-muted-foreground">Producción Audiovisual</span></li>
              <li><span className="text-muted-foreground">Registro de Marcas</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© 2026 Komuna Creativa. Todos los derechos reservados.</p>
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <MapPin className="w-4 h-4" />Posadas, Misiones, Argentina
          </p>
        </div>
      </div>
    </footer>
  );
}

// Admin Login Modal
function AdminLoginModal({ isOpen, onClose, onLogin }: { isOpen: boolean; onClose: () => void; onLogin: (username: string, password: string) => boolean }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simular delay para efecto de carga
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const success = onLogin(username, password);
    if (success) {
      setUsername('');
      setPassword('');
      setError('');
      setIsLoading(false);
      onClose();
    } else {
      setIsLoading(false);
      setError('Usuario o contraseña incorrectos');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      {/* Overlay oscuro */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-md" 
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-md bg-[#0f0f14] border border-violet-500/30 rounded-2xl overflow-hidden shadow-2xl shadow-violet-500/20"
        >
          {/* Header con gradiente */}
          <div className="relative bg-gradient-to-r from-violet-600/30 to-purple-600/30 p-8 pb-6">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-purple-500/20" />
            <div className="relative text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-purple flex items-center justify-center mx-auto mb-4 shadow-lg shadow-violet-500/30">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                Panel de Administración
              </h2>
              <p className="text-sm text-gray-400 mt-2">
                Ingresá tus credenciales para continuar
              </p>
            </div>
          </div>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="p-8 pt-6 space-y-5">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Usuario</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <Input 
                    type="text" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Ingresá tu usuario"
                    className="pl-10 bg-[#1a1a24] border-gray-700 text-white placeholder:text-gray-500 focus:border-violet-500 focus:ring-violet-500/20 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Contraseña</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <Input 
                    type="password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Ingresá tu contraseña"
                    className="pl-10 bg-[#1a1a24] border-gray-700 text-white placeholder:text-gray-500 focus:border-violet-500 focus:ring-violet-500/20 transition-colors"
                  />
                </div>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/15 border border-red-500/30">
                <div className="w-5 h-5 rounded-full bg-red-500/30 flex items-center justify-center">
                  <span className="text-red-400 text-xs font-bold">!</span>
                </div>
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            <Button 
              type="submit" 
              disabled={isLoading || !username || !password}
              className="w-full bg-gradient-purple hover:opacity-90 text-white py-6 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-violet-500/25"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Ingresando...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Ingresar
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

// Admin Panel
function AdminPanel({ 
  isOpen, 
  onClose, 
  adminData,
  siteContent,
  portfolio, 
  services,
  team,
  addService,
  deleteService,
  addTeamMember,
  deleteTeamMember,
  addPortfolioItem,
  deletePortfolioItem,
  changePassword,
  changeUsername,
  updateSocialLinks,
  updateHeroContent,
  updateAboutContent,
  updateService,
  updateTeamMember,
  updateKioskitoContent,
  updateContactContent,
  updateFooterContent,
  updateLogo,
  resetAllData,
  logout
}: {
  isOpen: boolean;
  onClose: () => void;
  adminData: { username: string; password: string; socialLinks: { instagram: string; facebook: string; tiktok: string; behance: string; linkedin: string } };
  siteContent: SiteContent;
  portfolio: PortfolioItem[];
  services: Service[];
  team: TeamMember[];
  addService: (s: Omit<Service, 'id'>) => void;
  updateService: (id: string, s: Partial<Service>) => void;
  deleteService: (id: string) => void;
  addTeamMember: (m: Omit<TeamMember, 'id'>) => void;
  updateTeamMember: (id: string, m: Partial<TeamMember>) => void;
  deleteTeamMember: (id: string) => void;
  addPortfolioItem: (p: Omit<PortfolioItem, 'id' | 'createdAt'>) => void;
  deletePortfolioItem: (id: string) => void;
  changePassword: (p: string) => void;
  updateSocialLinks: (l: { instagram: string; facebook: string; tiktok: string; behance: string; linkedin: string }) => void;
  updateHeroContent: (c: Partial<SiteContent['hero']>) => void;
  updateAboutContent: (c: Partial<SiteContent['about']>) => void;
  updateKioskitoContent: (c: Partial<SiteContent['kioskito']>) => void;
  updateContactContent: (c: Partial<SiteContent['contact']>) => void;
  updateFooterContent: (c: Partial<SiteContent['footer']>) => void;
  updateLogo: (l: Partial<SiteContent['logo']>) => void;
  resetAllData: () => void;
  logout: () => void;
}) {
  const [activeTab, setActiveTab] = useState('general');
  const [newPassword, setNewPassword] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [socialLinks, setSocialLinks] = useState(adminData.socialLinks);

  // Form states for content editing
  const [heroForm, setHeroForm] = useState(siteContent.hero);
  const [aboutForm, setAboutForm] = useState(siteContent.about);
  const [kioskitoForm, setKioskitoForm] = useState(siteContent.kioskito);
  const [contactForm, setContactForm] = useState(siteContent.contact);
  const [footerForm, setFooterForm] = useState(siteContent.footer);
  const [logoForm, setLogoForm] = useState(siteContent.logo);

  // Edit states
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);

  const handleSaveHero = () => {
    updateHeroContent(heroForm);
    alert('Contenido del Hero guardado');
  };

  const handleSaveAbout = () => {
    updateAboutContent(aboutForm);
    alert('Contenido de Nosotros guardado');
  };

  const handleSaveKioskito = () => {
    updateKioskitoContent(kioskitoForm);
    alert('Contenido del Kioskito guardado');
  };

  const handleSaveContact = () => {
    updateContactContent(contactForm);
    alert('Contenido de Contacto guardado');
  };

  const handleSaveFooter = () => {
    updateFooterContent(footerForm);
    alert('Contenido del Footer guardado');
  };

  const handleSaveLogo = async (file: File | null) => {
    if (file) {
      const base64 = await fileToBase64(file);
      updateLogo({ image: base64 });
      setLogoForm({ ...logoForm, image: base64 });
      alert('Logo actualizado');
    }
  };

  const handleChangePassword = () => {
    if (newPassword) {
      changePassword(newPassword);
      setNewPassword('');
      alert('Contraseña actualizada');
    }
  };

  const handleChangeUsername = () => {
    if (newUsername) {
      changeUsername(newUsername);
      setNewUsername('');
      alert('Usuario actualizado');
    }
  };

  const handleSaveSocialLinks = () => {
    updateSocialLinks(socialLinks);
    alert('Redes sociales actualizadas');
  };

  const handleAddService = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    addService({
      icon: formData.get('icon') as string,
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      features: (formData.get('features') as string).split(',').map(f => f.trim()),
    });
    form.reset();
  };

  const handleAddTeamMember = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const file = formData.get('image') as File;
    let imageBase64 = '';
    if (file && file.size > 0) {
      imageBase64 = await fileToBase64(file);
    }
    addTeamMember({
      name: formData.get('name') as string,
      role: formData.get('role') as string,
      specialty: formData.get('specialty') as string,
      description: formData.get('description') as string,
      image: imageBase64 || 'https://via.placeholder.com/400',
    });
    form.reset();
  };

  // Edit service handlers
  const handleUpdateService = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingService) return;
    const form = e.currentTarget;
    const formData = new FormData(form);
    updateService(editingService.id, {
      icon: formData.get('icon') as string,
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      features: (formData.get('features') as string).split(',').map(f => f.trim()),
    });
    setEditingService(null);
    alert('Servicio actualizado');
  };

  // Edit team member handlers
  const handleUpdateTeamMember = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingMember) return;
    const form = e.currentTarget;
    const formData = new FormData(form);
    const file = formData.get('image') as File;
    let imageBase64 = editingMember.image;
    if (file && file.size > 0) {
      imageBase64 = await fileToBase64(file);
    }
    updateTeamMember(editingMember.id, {
      name: formData.get('name') as string,
      role: formData.get('role') as string,
      specialty: formData.get('specialty') as string,
      description: formData.get('description') as string,
      image: imageBase64,
    });
    setEditingMember(null);
    alert('Miembro del equipo actualizado');
  };

  const handleAddPortfolio = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const file = formData.get('image') as File;
    let imageBase64 = '';
    if (file && file.size > 0) {
      imageBase64 = await fileToBase64(file);
    }
    addPortfolioItem({
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      image: imageBase64 || 'https://via.placeholder.com/600',
      videoUrl: formData.get('videoUrl') as string,
      link: formData.get('link') as string,
      services: (formData.get('services') as string).split(',').map(s => s.trim()),
      results: formData.get('results') as string,
    });
    form.reset();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-background">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-purple flex items-center justify-center">
              <Settings className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">Panel de Administración</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={onClose} className="border-border/50">
              <ChevronLeft className="w-4 h-4 mr-2" />Volver al sitio
            </Button>
            <Button variant="destructive" onClick={logout}>
              <LogOut className="w-4 h-4 mr-2" />Cerrar sesión
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-6 mb-8">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="hero">Hero</TabsTrigger>
              <TabsTrigger value="servicios">Servicios</TabsTrigger>
              <TabsTrigger value="equipo">Equipo</TabsTrigger>
              <TabsTrigger value="portafolio">Portafolio</TabsTrigger>
              <TabsTrigger value="config">Configuración</TabsTrigger>
            </TabsList>

            {/* General Tab */}
            <TabsContent value="general" className="space-y-6">
              {/* Logo */}
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Logo del Sitio</h3>
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-xl bg-gradient-purple flex items-center justify-center overflow-hidden">
                    {logoForm.image ? (
                      <img src={logoForm.image} alt="Logo" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-white font-bold text-3xl">K</span>
                    )}
                  </div>
                  <div className="flex-1 space-y-4">
                    <Input 
                      value={logoForm.text} 
                      onChange={(e) => setLogoForm({ ...logoForm, text: e.target.value })}
                      placeholder="Texto del logo" 
                      className="bg-secondary/50"
                    />
                    <label className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border/50 cursor-pointer hover:bg-secondary transition-colors w-fit">
                      <Upload className="w-4 h-4" />
                      <span className="text-sm">Cambiar imagen del logo</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={(e) => handleSaveLogo(e.target.files?.[0] || null)} 
                        className="hidden" 
                      />
                    </label>
                    <Button onClick={handleSaveLogo as any} className="bg-gradient-purple text-white">
                      <Save className="w-4 h-4 mr-2" />Guardar Logo
                    </Button>
                  </div>
                </div>
              </div>

              {/* Nosotros */}
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Sección Nosotros</h3>
                <div className="space-y-4">
                  <Input 
                    value={aboutForm.title} 
                    onChange={(e) => setAboutForm({ ...aboutForm, title: e.target.value })}
                    placeholder="Título" 
                    className="bg-secondary/50"
                  />
                  <Textarea 
                    value={aboutForm.description} 
                    onChange={(e) => setAboutForm({ ...aboutForm, description: e.target.value })}
                    placeholder="Descripción principal" 
                    className="bg-secondary/50"
                    rows={3}
                  />
                  <Textarea 
                    value={aboutForm.secondaryText} 
                    onChange={(e) => setAboutForm({ ...aboutForm, secondaryText: e.target.value })}
                    placeholder="Texto secundario" 
                    className="bg-secondary/50"
                    rows={2}
                  />
                  <Button onClick={handleSaveAbout} className="bg-gradient-purple text-white">
                    <Save className="w-4 h-4 mr-2" />Guardar Nosotros
                  </Button>
                </div>
              </div>

              {/* Footer */}
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Footer</h3>
                <Textarea 
                  value={footerForm.description} 
                  onChange={(e) => setFooterForm({ ...footerForm, description: e.target.value })}
                  placeholder="Descripción del footer" 
                  className="bg-secondary/50"
                  rows={3}
                />
                <Button onClick={handleSaveFooter} className="bg-gradient-purple text-white mt-4">
                  <Save className="w-4 h-4 mr-2" />Guardar Footer
                </Button>
              </div>
            </TabsContent>

            {/* Hero Tab */}
            <TabsContent value="hero" className="space-y-6">
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Contenido del Hero</h3>
                <div className="space-y-4">
                  <Textarea 
                    value={heroForm.headline} 
                    onChange={(e) => setHeroForm({ ...heroForm, headline: e.target.value })}
                    placeholder="Headline principal" 
                    className="bg-secondary/50"
                    rows={2}
                  />
                  <Textarea 
                    value={heroForm.subheadline} 
                    onChange={(e) => setHeroForm({ ...heroForm, subheadline: e.target.value })}
                    placeholder="Subheadline" 
                    className="bg-secondary/50"
                    rows={2}
                  />
                  <Input 
                    value={heroForm.ctaText} 
                    onChange={(e) => setHeroForm({ ...heroForm, ctaText: e.target.value })}
                    placeholder="Texto del botón CTA" 
                    className="bg-secondary/50"
                  />
                  <Button onClick={handleSaveHero} className="bg-gradient-purple text-white">
                    <Save className="w-4 h-4 mr-2" />Guardar Hero
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Servicios Tab */}
            <TabsContent value="servicios" className="space-y-6">
              {/* Add Service */}
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Agregar Servicio</h3>
                <form onSubmit={handleAddService} className="grid md:grid-cols-2 gap-4">
                  <Input name="title" placeholder="Nombre del servicio" className="bg-secondary/50" required />
                  <select name="icon" className="px-4 py-2 rounded-lg bg-secondary/50 border border-border text-white">
                    <option value="Palette">Palette (Diseño)</option>
                    <option value="Brush">Brush (Arte)</option>
                    <option value="Code2">Code2 (Código)</option>
                    <option value="Share2">Share2 (Redes)</option>
                    <option value="TrendingUp">TrendingUp (Marketing)</option>
                    <option value="Camera">Camera (Cámara)</option>
                    <option value="Music">Music (Música)</option>
                    <option value="BadgeCheck">BadgeCheck (Marcas)</option>
                  </select>
                  <Textarea name="description" placeholder="Descripción" className="bg-secondary/50 md:col-span-2" required />
                  <Input name="features" placeholder="Características (separadas por coma)" className="bg-secondary/50 md:col-span-2" required />
                  <Button type="submit" className="bg-gradient-purple text-white md:col-span-2">
                    <Plus className="w-4 h-4 mr-2" />Agregar Servicio
                  </Button>
                </form>
              </div>

              {/* Edit Service Modal */}
              {editingService && (
                <div className="glass rounded-2xl p-6 border border-primary/50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-white">Editar Servicio</h3>
                    <button onClick={() => setEditingService(null)} className="text-muted-foreground hover:text-white">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <form onSubmit={handleUpdateService} className="grid md:grid-cols-2 gap-4">
                    <Input name="title" defaultValue={editingService.title} placeholder="Nombre del servicio" className="bg-secondary/50" required />
                    <select name="icon" defaultValue={editingService.icon} className="px-4 py-2 rounded-lg bg-secondary/50 border border-border text-white">
                      <option value="Palette">Palette (Diseño)</option>
                      <option value="Brush">Brush (Arte)</option>
                      <option value="Code2">Code2 (Código)</option>
                      <option value="Share2">Share2 (Redes)</option>
                      <option value="TrendingUp">TrendingUp (Marketing)</option>
                      <option value="Camera">Camera (Cámara)</option>
                      <option value="Music">Music (Música)</option>
                      <option value="BadgeCheck">BadgeCheck (Marcas)</option>
                    </select>
                    <Textarea name="description" defaultValue={editingService.description} placeholder="Descripción" className="bg-secondary/50 md:col-span-2" required />
                    <Input name="features" defaultValue={editingService.features.join(', ')} placeholder="Características (separadas por coma)" className="bg-secondary/50 md:col-span-2" required />
                    <Button type="submit" className="bg-gradient-purple text-white md:col-span-2">
                      <Save className="w-4 h-4 mr-2" />Guardar Cambios
                    </Button>
                  </form>
                </div>
              )}

              {/* List Services */}
              <div className="grid gap-4">
                {services.map((service) => (
                  <div key={service.id} className="glass rounded-xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                        {(() => {
                          const IconComponent = iconMap[service.icon] || Palette;
                          return <IconComponent className="w-5 h-5 text-white" />;
                        })()}
                      </div>
                      <div>
                        <h4 className="font-bold text-white">{service.title}</h4>
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => setEditingService(service)}>
                        <Edit3 className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => deleteService(service.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Equipo Tab */}
            <TabsContent value="equipo" className="space-y-6">
              {/* Add Team Member */}
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Agregar Miembro del Equipo</h3>
                <form onSubmit={handleAddTeamMember} className="grid md:grid-cols-2 gap-4">
                  <Input name="name" placeholder="Nombre completo" className="bg-secondary/50" required />
                  <Input name="role" placeholder="Rol/Cargo" className="bg-secondary/50" required />
                  <Input name="specialty" placeholder="Especialidad" className="bg-secondary/50 md:col-span-2" required />
                  <Textarea name="description" placeholder="Descripción breve" className="bg-secondary/50 md:col-span-2" required />
                  <div className="md:col-span-2">
                    <label className="block text-sm text-muted-foreground mb-2">Foto</label>
                    <Input name="image" type="file" accept="image/*" className="bg-secondary/50" />
                  </div>
                  <Button type="submit" className="bg-gradient-purple text-white md:col-span-2">
                    <Plus className="w-4 h-4 mr-2" />Agregar Miembro
                  </Button>
                </form>
              </div>

              {/* Edit Team Member Modal */}
              {editingMember && (
                <div className="glass rounded-2xl p-6 border border-primary/50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-white">Editar Miembro del Equipo</h3>
                    <button onClick={() => setEditingMember(null)} className="text-muted-foreground hover:text-white">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <form onSubmit={handleUpdateTeamMember} className="grid md:grid-cols-2 gap-4">
                    <Input name="name" defaultValue={editingMember.name} placeholder="Nombre completo" className="bg-secondary/50" required />
                    <Input name="role" defaultValue={editingMember.role} placeholder="Rol/Cargo" className="bg-secondary/50" required />
                    <Input name="specialty" defaultValue={editingMember.specialty} placeholder="Especialidad" className="bg-secondary/50 md:col-span-2" required />
                    <Textarea name="description" defaultValue={editingMember.description} placeholder="Descripción breve" className="bg-secondary/50 md:col-span-2" required />
                    <div className="md:col-span-2">
                      <label className="block text-sm text-muted-foreground mb-2">Foto actual</label>
                      <img src={editingMember.image} alt={editingMember.name} className="w-20 h-20 rounded-lg object-cover mb-2" />
                      <label className="block text-sm text-muted-foreground mb-2">Cambiar foto (opcional)</label>
                      <Input name="image" type="file" accept="image/*" className="bg-secondary/50" />
                    </div>
                    <Button type="submit" className="bg-gradient-purple text-white md:col-span-2">
                      <Save className="w-4 h-4 mr-2" />Guardar Cambios
                    </Button>
                  </form>
                </div>
              )}

              {/* List Team */}
              <div className="grid md:grid-cols-2 gap-4">
                {team.map((member) => (
                  <div key={member.id} className="glass rounded-xl p-4 flex items-center gap-4">
                    <img src={member.image} alt={member.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1">
                      <h4 className="font-bold text-white">{member.name}</h4>
                      <p className="text-sm text-primary">{member.role}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => setEditingMember(member)}>
                        <Edit3 className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => deleteTeamMember(member.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Portafolio Tab */}
            <TabsContent value="portafolio" className="space-y-6">
              {/* Add Portfolio */}
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Agregar Proyecto</h3>
                <form onSubmit={handleAddPortfolio} className="grid md:grid-cols-2 gap-4">
                  <Input name="title" placeholder="Título del proyecto" className="bg-secondary/50" required />
                  <div className="md:col-span-2">
                    <label className="block text-sm text-muted-foreground mb-2">Imagen</label>
                    <Input name="image" type="file" accept="image/*" className="bg-secondary/50" required />
                  </div>
                  <Input name="videoUrl" placeholder="URL del video (opcional)" className="bg-secondary/50" />
                  <Input name="link" placeholder="Link externo (opcional)" className="bg-secondary/50" />
                  <Input name="services" placeholder="Servicios (separados por coma)" className="bg-secondary/50 md:col-span-2" required />
                  <Textarea name="description" placeholder="Descripción" className="bg-secondary/50 md:col-span-2" required />
                  <Textarea name="results" placeholder="Resultados" className="bg-secondary/50 md:col-span-2" required />
                  <Button type="submit" className="bg-gradient-purple text-white md:col-span-2">
                    <Plus className="w-4 h-4 mr-2" />Agregar Proyecto
                  </Button>
                </form>
              </div>

              {/* List Portfolio */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {portfolio.map((item) => (
                  <div key={item.id} className="glass rounded-xl p-4">
                    <img src={item.image} alt={item.title} className="w-full h-32 object-cover rounded-lg mb-3" />
                    <h4 className="font-bold text-white">{item.title}</h4>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="destructive" onClick={() => deletePortfolioItem(item.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Config Tab */}
            <TabsContent value="config" className="space-y-6">
              {/* Kioskito */}
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Kioskito de Diseño</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Imagen del Banner</label>
                    <ImageUpload 
                      value={kioskitoForm.bannerImage} 
                      onChange={(base64) => setKioskitoForm({ ...kioskitoForm, bannerImage: base64 })}
                      label="Banner del Kioskito"
                    />
                  </div>
                  <Input 
                    value={kioskitoForm.bannerLink} 
                    onChange={(e) => setKioskitoForm({ ...kioskitoForm, bannerLink: e.target.value })}
                    placeholder="Link del banner" 
                    className="bg-secondary/50"
                  />
                  <Input 
                    value={kioskitoForm.title} 
                    onChange={(e) => setKioskitoForm({ ...kioskitoForm, title: e.target.value })}
                    placeholder="Título" 
                    className="bg-secondary/50"
                  />
                  <Textarea 
                    value={kioskitoForm.subtitle} 
                    onChange={(e) => setKioskitoForm({ ...kioskitoForm, subtitle: e.target.value })}
                    placeholder="Subtítulo" 
                    className="bg-secondary/50"
                  />
                  <Input 
                    value={kioskitoForm.ctaText} 
                    onChange={(e) => setKioskitoForm({ ...kioskitoForm, ctaText: e.target.value })}
                    placeholder="Texto del CTA" 
                    className="bg-secondary/50"
                  />
                  <Button onClick={handleSaveKioskito} className="bg-gradient-purple text-white">
                    <Save className="w-4 h-4 mr-2" />Guardar Kioskito
                  </Button>
                </div>
              </div>

              {/* Contact */}
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Contacto</h3>
                <div className="space-y-4">
                  <Input 
                    value={contactForm.whatsappLink} 
                    onChange={(e) => setContactForm({ ...contactForm, whatsappLink: e.target.value })}
                    placeholder="Link de WhatsApp" 
                    className="bg-secondary/50"
                  />
                  <Input 
                    value={contactForm.email} 
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="Email" 
                    className="bg-secondary/50"
                  />
                  <Input 
                    value={contactForm.phone} 
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    placeholder="Teléfono" 
                    className="bg-secondary/50"
                  />
                  <Input 
                    value={contactForm.address} 
                    onChange={(e) => setContactForm({ ...contactForm, address: e.target.value })}
                    placeholder="Dirección" 
                    className="bg-secondary/50"
                  />
                  <Button onClick={handleSaveContact} className="bg-gradient-purple text-white">
                    <Save className="w-4 h-4 mr-2" />Guardar Contacto
                  </Button>
                </div>
              </div>

              {/* Social Links */}
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Redes Sociales</h3>
                <div className="space-y-4">
                  <Input value={socialLinks.instagram} onChange={(e) => setSocialLinks({...socialLinks, instagram: e.target.value})}
                    placeholder="Instagram" className="bg-secondary/50" />
                  <Input value={socialLinks.facebook} onChange={(e) => setSocialLinks({...socialLinks, facebook: e.target.value})}
                    placeholder="Facebook" className="bg-secondary/50" />
                  <Input value={socialLinks.tiktok} onChange={(e) => setSocialLinks({...socialLinks, tiktok: e.target.value})}
                    placeholder="TikTok" className="bg-secondary/50" />
                  <Input value={socialLinks.behance} onChange={(e) => setSocialLinks({...socialLinks, behance: e.target.value})}
                    placeholder="Behance" className="bg-secondary/50" />
                  <Input value={socialLinks.linkedin} onChange={(e) => setSocialLinks({...socialLinks, linkedin: e.target.value})}
                    placeholder="LinkedIn" className="bg-secondary/50" />
                  <Button onClick={handleSaveSocialLinks} className="bg-gradient-purple text-white w-full">
                    <Save className="w-4 h-4 mr-2" />Guardar Redes Sociales
                  </Button>
                </div>
              </div>

              {/* Username */}
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Cambiar Usuario</h3>
                <div className="flex gap-4">
                  <Input type="text" value={newUsername} onChange={(e) => setNewUsername(e.target.value)}
                    placeholder="Nuevo usuario" className="bg-secondary/50 flex-1" />
                  <Button onClick={handleChangeUsername} className="bg-gradient-purple text-white">
                    <Save className="w-4 h-4 mr-2" />Guardar
                  </Button>
                </div>
              </div>

              {/* Password */}
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Cambiar Contraseña</h3>
                <div className="flex gap-4">
                  <Input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Nueva contraseña" className="bg-secondary/50 flex-1" />
                  <Button onClick={handleChangePassword} className="bg-gradient-purple text-white">
                    <Save className="w-4 h-4 mr-2" />Guardar
                  </Button>
                </div>
              </div>

              {/* Reset */}
              <div className="glass rounded-2xl p-6 border border-red-500/30">
                <h3 className="text-lg font-bold text-red-400 mb-4">Zona Peligrosa</h3>
                <Button variant="destructive" onClick={resetAllData} className="w-full">
                  <Trash2 className="w-4 h-4 mr-2" />Restablecer todos los datos
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

// Main App
function App() {
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  
  const {
    isAuthenticated,
    adminData,
    siteContent,
    portfolio,
    services,
    team,
    login,
    logout,
    changePassword,
    changeUsername,
    updateSocialLinks,
    updateHeroContent,
    updateAboutContent,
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
    deletePortfolioItem,
    resetAllData,
  } = useAdmin();

  useEffect(() => {
    if (isAuthenticated) {
      setShowAdminPanel(true);
    }
  }, [isAuthenticated]);

  const handleLogin = (username: string, password: string): boolean => {
    return login(username, password);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation onAdminClick={() => setShowAdminLogin(true)} logo={siteContent.logo} />
      
      <main>
        <HeroSection content={siteContent.hero} />
        <SobreSection content={siteContent.about} />
        <HistorySection content={siteContent.history} />
        <ServicesSection content={siteContent.services} services={services} />
        <TeamSection content={siteContent.team} team={team} />
        <KioskitoSection content={siteContent.kioskito} />
        <ObjetivosSection content={siteContent.objetivos} />
        <PublicoSection content={siteContent.publico} />
        <ImpactoSection content={siteContent.impacto} />
        <PortfolioSection content={siteContent.portfolio} portfolio={portfolio} />
        <ContactSection content={siteContent.contact} socialLinks={adminData.socialLinks} />
      </main>
      
      <Footer content={siteContent.footer} socialLinks={adminData.socialLinks} logo={siteContent.logo} />

      <AdminLoginModal 
        isOpen={showAdminLogin} 
        onClose={() => setShowAdminLogin(false)} 
        onLogin={handleLogin} 
      />

      {showAdminPanel && (
        <AdminPanel
          isOpen={showAdminPanel}
          onClose={() => setShowAdminPanel(false)}
          adminData={adminData}
          siteContent={siteContent}
          portfolio={portfolio}
          services={services}
          team={team}
          addService={addService}
          updateService={updateService}
          deleteService={deleteService}
          addTeamMember={addTeamMember}
          updateTeamMember={updateTeamMember}
          deleteTeamMember={deleteTeamMember}
          addPortfolioItem={addPortfolioItem}
          deletePortfolioItem={deletePortfolioItem}
          changePassword={changePassword}
          changeUsername={changeUsername}
          updateSocialLinks={updateSocialLinks}
          updateHeroContent={updateHeroContent}
          updateAboutContent={updateAboutContent}
          updateKioskitoContent={updateKioskitoContent}
          updateContactContent={updateContactContent}
          updateFooterContent={updateFooterContent}
          updateLogo={updateLogo}
          resetAllData={resetAllData}
          logout={() => { logout(); setShowAdminPanel(false); }}
        />
      )}
    </div>
  );
}

export default App;
