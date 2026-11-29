import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight, Languages, MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import lunchImage from '@/assets/almuerzo-amigos.jpg';
import lunchMesa from '@/assets/almuerzo-mesa.jpg';
import lunchBrindis from '@/assets/almuerzo-brindis.jpg';
import lunchSalmon from '@/assets/almuerzo-salmon-pisco.jpg';
import sunsetTerraza from '@/assets/sunset-terraza.jpg';
import sunsetMar from '@/assets/sunset-mar.jpg';
import sunsetAmigos from '@/assets/sunset-amigos.jpg';
import sunsetFamilia from '@/assets/sunset-familia.jpg';
import sunsetParrilla from '@/assets/sunset-parrilla.jpg';
import sunsetPareja from '@/assets/sunset-pareja.jpg';
import comboParrilla from '@/assets/combo-parrilla.jpg';
import comboCeviche from '@/assets/combo-ceviche.jpg';
import nerudaNobel from '@/assets/neruda-nobel.jpg';
import nerudaNobel2 from '@/assets/neruda-nobel-2.jpg';
import nerudaNobel3 from '@/assets/neruda-nobel-3.jpg';
import nerudaNobel4 from '@/assets/neruda-nobel-4.jpg';
import cumpleHosts from '@/assets/hosts-image.jpg';
import { useNavigate } from 'react-router-dom';

type Exp = { titleKey: string; descKey: string; images: string[]; duration: string; featured?: boolean; langs?: string; hidden?: boolean; title?: string; desc?: string; href?: string };

// hidden: true = experiencia desactivada por ahora (no se muestra)
const allExperiences: Exp[] = [
  { titleKey: '', descKey: '', title: 'Mi cumpleaños 🎂', desc: 'Sábado 26 de diciembre, de 12:00 a 24:00 hrs. Piscina, playa y atardecer. Toca aquí para ver la dirección, qué traer y confirmar tu asistencia.', images: [cumpleHosts, sunsetPareja, sunsetFamilia], duration: 'Sáb 26 dic · 12:00–24:00', featured: true, href: '/cumple' },
  { hidden: true, titleKey: 'exp.lunch', descKey: 'exp.lunchDesc', images: [lunchMesa, lunchSalmon, lunchBrindis, lunchImage], duration: '13:00 – 16:00' },
  { hidden: true, titleKey: 'exp.sundowner', descKey: 'exp.sundownerDesc', images: [sunsetTerraza, sunsetFamilia, sunsetParrilla, sunsetMar, sunsetAmigos, sunsetPareja], duration: '16:00 – 20:30' },
  { hidden: true, titleKey: 'exp.combo', descKey: 'exp.comboDesc', images: [comboParrilla, comboCeviche], duration: '13:00 – 20:30', featured: true },
  { hidden: true, titleKey: 'exp.neruda2', descKey: 'exp.neruda2Desc', images: [nerudaNobel3, nerudaNobel4, nerudaNobel, nerudaNobel2], duration: '≈ 4 h', langs: 'English / Español' },
];
const experiences = allExperiences.filter((e) => !e.hidden);

// Fotos de cada experiencia: para agregar más, súmalas al arreglo "images".
const PhotoCarousel = ({ images, alt }: { images: string[]; alt: string }) => {
  const [i, setI] = useState(0);
  const n = images.length;
  useEffect(() => {
    if (n < 2) return;
    const id = setInterval(() => setI((x) => (x + 1) % n), 4000);
    return () => clearInterval(id);
  }, [n]);
  return (
    <>
      {images.map((src, k) => (
        <img
          key={src}
          src={src}
          alt={alt}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 group-hover:scale-110 ${k === i ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
      {n > 1 && (
        <>
          <button
            type="button"
            aria-label="Foto anterior"
            onClick={(e) => { e.stopPropagation(); setI((i - 1 + n) % n); }}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/80 p-1 hover:bg-white"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Foto siguiente"
            onClick={(e) => { e.stopPropagation(); setI((i + 1) % n); }}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/80 p-1 hover:bg-white"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <div className="absolute bottom-3 right-3 z-10 flex gap-1.5">
            {images.map((_, k) => (
              <button
                key={k}
                type="button"
                aria-label={`Foto ${k + 1}`}
                onClick={(e) => { e.stopPropagation(); setI(k); }}
                className={`h-2 rounded-full transition-all ${k === i ? 'w-4 bg-white' : 'w-2 bg-white/60'}`}
              />
            ))}
          </div>
        </>
      )}
    </>
  );
};

const RecommendationsSection = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const title = (e: Exp) => e.title ?? t(e.titleKey);
  const open = (e: Exp) => (e.href ? navigate(e.href) : openWhatsApp(title(e)));
  const openWhatsApp = (title: string) =>
    window.open(
      `https://wa.me/56991748857?text=${encodeURIComponent(`${t('exp.waMsg')} "${title}" 🌅`)}`,
      '_blank',
      'noopener',
    );

  return (
    <section id="experiences" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-center text-foreground mb-4 animate-fade-in">
          {t('exp.title')}
        </h2>
        <p className="text-center text-muted-foreground max-w-3xl mx-auto mb-12 animate-fade-in">
          {t('exp.subtitle')}
        </p>

        <div className={`grid gap-6 mx-auto ${experiences.length === 1 ? "max-w-md" : "sm:grid-cols-2 xl:grid-cols-4 max-w-7xl"}`}>
          {experiences.map((exp, index) => (
            <Card
              key={index}
              className={`overflow-hidden shadow-soft hover:shadow-lg transition-smooth animate-slide-up group flex flex-col cursor-pointer ${exp.featured ? 'ring-2 ring-primary' : ''}`}
              style={{ animationDelay: `${index * 100}ms` }}
              role="link"
              tabIndex={0}
              onClick={() => open(exp)}
              onKeyDown={(e) => { if (e.key === 'Enter') open(exp); }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <PhotoCarousel images={exp.images} alt={title(exp)} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                {exp.featured && (
                  <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    {exp.href ? '¡Estás invitado!' : t('exp.comboBadge')}
                  </span>
                )}
                <div className="absolute bottom-3 left-3 flex gap-2">
                  <span className="bg-white/90 text-foreground text-xs font-semibold px-2 py-1 rounded">
                    {exp.duration}
                  </span>
                </div>
              </div>
              <CardContent className="p-6 space-y-4 flex flex-col flex-1">
                <h3 className="text-xl font-heading font-semibold text-foreground">
                  {title(exp)}
                </h3>
                {exp.langs && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                    <Languages className="w-3.5 h-3.5" />
                    {exp.langs}
                  </p>
                )}
                <p className="text-muted-foreground text-sm flex-1">{exp.desc ?? t(exp.descKey)}</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  tabIndex={-1}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {exp.href ? 'Ver invitación' : t('exp.bookNow')}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-in">
          <Button
            size="lg"
            variant="secondary"
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            {t('exp.moreInfo')}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default RecommendationsSection;
