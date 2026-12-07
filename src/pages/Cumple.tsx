import { Link } from 'react-router-dom';
import { Bus, Sunset, ArrowLeft, CalendarPlus, CalendarDays, Clock, MapPin, BedDouble, MessageCircle, Waves, Shirt, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import hosts from '@/assets/hosts-image.jpg';
import parrilla from '@/assets/combo-parrilla.jpg';
import terraza from '@/assets/sunset-terraza.jpg';
import ceviche from '@/assets/combo-ceviche.jpg';
import mapaTurbus from '@/assets/mapa-turbus.jpg';

// ✏️ Datos de la invitación: cambia aquí la dirección, los regalos o el WhatsApp.
const DIRECCION = 'Sendero Morgan 293, El Quisco';
const WHATSAPP = '56991748857';
const AIRBNB_QUISCO = 'https://www.airbnb.cl/s/El-Quisco--Chile/homes?checkin=2026-12-26&checkout=2026-12-27&adults=2';
const GCAL = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Cumpleaños en El Quisco 🎂')}&dates=20261226T120000/20261227T000000&ctz=America/Santiago&location=${encodeURIComponent(DIRECCION + ', Chile')}&details=${encodeURIComponent('¡No olvides tu traje de baño, habrá piscina! Invitación: https://sunsetexperience.cl/cumple')}`;
const RUTA_BUS = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent('Terminal de Buses Turbus, El Quisco, Chile')}&destination=${encodeURIComponent(DIRECCION + ', Chile')}&travelmode=walking`;
const RIU_TAI = 'https://www.resortriu-tai.cl/#cotizar';

const Item = ({ icon: Icon, title, children }: { icon: typeof MapPin; title: string; children: React.ReactNode }) => (
  <div className="rounded-2xl bg-card border border-border p-6 shadow-soft">
    <div className="flex items-center gap-3 mb-3">
      <span className="grid place-items-center w-10 h-10 rounded-full bg-primary/10 text-primary"><Icon className="w-5 h-5" /></span>
      <h2 className="text-xl font-heading font-semibold text-foreground">{title}</h2>
    </div>
    <div className="text-muted-foreground space-y-3">{children}</div>
  </div>
);

// ✏️ Lista de deseos. Para marcar algo como regalado, cambia reservado: false → true
const DESEOS = [
  { emoji: '👒', nombre: 'Sombreros playeros', nota: '¡Los estoy coleccionando!', buscar: 'sombrero playero', reservado: false },
  { emoji: '🧦', nombre: 'Calcetas de lana de oveja', nota: 'Para andar en la casa, me encantan', buscar: 'calcetas lana de oveja', reservado: false },
  { emoji: '🕶️', nombre: 'Gafas de sol', nota: '', buscar: 'gafas de sol', reservado: false },
  { emoji: '🚙', nombre: 'Aromas para la camioneta', nota: '', buscar: 'aromatizante auto', reservado: false },
  { emoji: '🌵', nombre: 'Suculentas', nota: 'Para plantar alrededor de la piscina', buscar: 'suculentas', reservado: false },
  { emoji: '🔥', nombre: 'Implementos parrilleros', nota: 'Pinzas, tabla para picar, delantal…', buscar: 'set parrillero', reservado: false },
  { emoji: '💡', nombre: 'Guirnalda de luces para la terraza', nota: 'Para las noches en la casa nueva', buscar: 'guirnalda luces exterior', reservado: false },
  { emoji: '🏖️', nombre: 'Toallas de piscina', nota: '', buscar: 'toalla de playa', reservado: false },
  { emoji: '🥂', nombre: 'Copas para el atardecer', nota: 'De vino o espumante', buscar: 'copas de vino', reservado: false },
  { emoji: '🛋️', nombre: 'Cojines o mantas para la terraza', nota: '', buscar: 'cojines exterior', reservado: false },
];

const Cumple = () => {
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DIRECCION + ', Chile')}`;
  const waze = `https://waze.com/ul?q=${encodeURIComponent(DIRECCION + ', Chile')}`;
  const confirmarEn = (bloque: string) =>
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`¡Hola! Confirmo mi asistencia a tu cumpleaños del sábado 26 de diciembre 🎉\n${bloque}\nVoy con: `)}`;
  const llegoTarde = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('¡Hola! Confirmo mi asistencia a tu cumpleaños del sábado 26 de diciembre 🎉\nNecesito llegar después de las 19:00, ¿coordinamos?\nVoy con: ')}`;
  const yoLoRegalo = (nombre: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`¡Hola! Para tu cumpleaños yo te regalo: ${nombre} 🎁`)}`;
  const alojamiento = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('¡Hola! Me gustaría quedarme el fin de semana del cumpleaños, ¿me ayudas con alojamiento? 🏖️')}`;


  return (
    <div className="min-h-screen bg-background">
      <header className="grid md:grid-cols-2 bg-[#12303f] text-white">
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[75vh] md:order-2">
          <img src={hosts} alt="Nicole y Top al atardecer" className="absolute inset-0 w-full h-full object-cover object-[45%_35%]" />
          <Link to="/" className="absolute top-5 left-5 z-10 inline-flex items-center gap-2 text-sm text-white/90 bg-black/40 backdrop-blur px-3 py-1.5 rounded-full hover:bg-black/60 md:hidden">
            <ArrowLeft className="w-4 h-4" /> Sunset Experience
          </Link>
        </div>
        <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-10 md:order-1 bg-gradient-to-br from-[#12303f] via-[#1d4a5e] to-[#c8643f]">
          <Link to="/" className="hidden md:inline-flex self-start items-center gap-2 text-sm text-white/80 hover:text-white mb-10">
            <ArrowLeft className="w-4 h-4" /> Sunset Experience
          </Link>
          <p className="uppercase tracking-[0.2em] text-sm text-white/80 mb-3">Sábado 26 de diciembre · 12:00 a 00:00 hrs · El Quisco · Celebración solo para adultos</p>
          <h1 className="text-4xl lg:text-6xl font-heading font-bold mb-4">¡Te invito a mi cumpleaños! 🎂</h1>
          <p className="text-lg text-white/90">Hay dos bloques de ingreso: <strong className="text-white">almuerzo</strong>, llegando entre 12:00 y 14:00, o <strong className="text-white">tarde</strong>, llegando entre 17:30 y 19:00.</p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Button asChild size="lg">
              <a href="#confirmar"><MessageCircle className="w-5 h-5 mr-2" /> Confirmar asistencia</a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href={GCAL} target="_blank" rel="noopener"><CalendarPlus className="w-5 h-5 mr-2" /> Agregar al calendario</a>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12 max-w-5xl grid md:grid-cols-2 gap-6">
        <div className="space-y-5">
          <Item icon={CalendarDays} title="Cuándo">
            <p className="flex items-center gap-2"><CalendarDays className="w-4 h-4" /> Sábado 26 de diciembre</p>
            <p className="flex items-center gap-2"><Clock className="w-4 h-4" /> De 12:00 (mediodía) a 00:00 hrs (medianoche)</p>
            <p className="flex items-center gap-2"><Clock className="w-4 h-4" /> Ingreso: almuerzo de 12:00 a 14:00 o tarde de 17:30 a 19:00</p>
            <p className="flex items-center gap-2"><Sunset className="w-4 h-4" /> Cantaremos el cumpleaños al atardecer, entre las 20:00 y las 20:30 🎂</p>
            <p className="flex items-center gap-2 font-medium text-foreground">🥂 Celebración solo para adultos</p>
          </Item>

          <Item icon={MapPin} title="Dónde">
            <p className="text-foreground font-medium">{DIRECCION}</p>
            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm" variant="outline"><a href={mapa} target="_blank" rel="noopener">Abrir en Google Maps</a></Button>
              <Button asChild size="sm" variant="outline"><a href={waze} target="_blank" rel="noopener">Abrir en Waze</a></Button>
            </div>
            <div className="pt-3 border-t border-border">
              <p className="flex items-center gap-2 text-foreground font-medium"><Bus className="w-4 h-4" /> ¿Vienes en bus?</p>
              <p className="text-sm mt-1">Bájate en el Terminal de Buses Turbus de El Quisco. La casa queda a solo 450 m, unos 6 minutos caminando por calle La Marina hacia el mar, y luego a la izquierda por Los Corsarios.</p>
              <a href={RUTA_BUS} target="_blank" rel="noopener" className="block mt-3">
                <img src={mapaTurbus} alt="Ruta caminando desde el Terminal Turbus hasta la casa: 450 m, 6 minutos" loading="lazy" className="w-full rounded-xl border border-border" />
              </a>
              <Button asChild size="sm" variant="outline" className="mt-3"><a href={RUTA_BUS} target="_blank" rel="noopener">Ver ruta caminando desde el terminal</a></Button>
            </div>
          </Item>

          <Item icon={Waves} title="Qué traer">
            <p>Traje de baño y toalla: ¡habrá piscina! También bloqueador y algo abrigado para el atardecer.</p>
          </Item>

        </div>
        <div className="space-y-5">

          <Item icon={BedDouble} title="¿Te quedas el fin de semana?">
            <p>Una buena opción cerca es el <strong className="text-foreground">Resort Riu Tai</strong> que queda a pasos de la casa, con piscina y cerca de la playa. O avísame y te ayudo a buscar otro alojamiento.</p>
            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm"><a href={RIU_TAI} target="_blank" rel="noopener">Cotizar en Riu Tai</a></Button>
              <Button asChild size="sm" variant="outline"><a href={AIRBNB_QUISCO} target="_blank" rel="noopener">Ver Airbnb en El Quisco</a></Button>
              <Button asChild size="sm" variant="outline"><a href={alojamiento} target="_blank" rel="noopener">Pedir ayuda con alojamiento</a></Button>
            </div>
            <p className="pt-2 text-sm">Nuestros departamentos en El Tabo, a 10 minutos:</p>
            <ul className="text-sm space-y-1">
              <li><a className="text-primary underline" href="https://www.airbnb.cl/rooms/753469374767232802?check_in=2026-12-26&check_out=2026-12-27" target="_blank" rel="noopener">Departamento 1 · 4,98★ (92 reseñas)</a></li>
              <li><a className="text-primary underline" href="https://www.airbnb.cl/rooms/1540725200520898894?check_in=2026-12-26&check_out=2026-12-27" target="_blank" rel="noopener">Departamento 2 · 5,0★ (24 reseñas)</a></li>
            </ul>
          </Item>

          <Item icon={Shirt} title="Dress code: playero 🏖️">
            <p>Ven con lo más playero que tengas: camisa hawaiana, vestido de verano, pareo, lentes de sol… ¡todo vale!</p>
            <p>Trae algún <strong className="text-foreground">sombrero playero 👒</strong> para el sol, que pega muy fuerte.</p>
          </Item>

          <Item icon={Gift} title="Lista de deseos 🎁">
            <p>Lo más importante es que vengas, no te compliques 😊 Pero si quieres darme un gusto, te dejo algunas ideas.</p>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm"><Gift className="w-4 h-4 mr-2" /> Ver lista de deseos</Button>
              </DialogTrigger>
              <DialogContent className="max-h-[85vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Lista de deseos 🎁</DialogTitle>
                  <DialogDescription>Lo más importante es que vengas, no te compliques 😊 Si quieres regalarme algo, avísame por WhatsApp para que no se repita.</DialogDescription>
                </DialogHeader>
                <ul className="space-y-3">
                  {DESEOS.map((d) => (
                    <li key={d.nombre} className={`rounded-xl border p-3 ${d.reservado ? 'opacity-50' : ''}`}>
                      <p className="font-medium text-foreground">{d.emoji} {d.nombre}</p>
                      {d.nota && <p className="text-sm text-muted-foreground">{d.nota}</p>}
                      {d.reservado ? (
                        <p className="text-sm font-medium mt-2">Ya reservado ✓</p>
                      ) : (
                        <div className="flex flex-wrap gap-2 mt-2">
                          <Button asChild size="sm"><a href={yoLoRegalo(d.nombre)} target="_blank" rel="noopener"><MessageCircle className="w-4 h-4 mr-1" /> Yo lo regalo</a></Button>
                          <Button asChild size="sm" variant="outline"><a href={`https://listado.mercadolibre.cl/${encodeURIComponent(d.buscar.replace(/ /g, '-'))}`} target="_blank" rel="noopener">Ver ideas</a></Button>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </DialogContent>
            </Dialog>
          </Item>

          <div id="confirmar" className="scroll-mt-6 rounded-2xl bg-primary text-primary-foreground p-6 text-center space-y-3">
            <p className="text-lg font-semibold">Confirma tu asistencia hasta el martes 8 de diciembre</p>
            <p className="text-sm text-primary-foreground/90">¿Te contabilizo para el almuerzo o para la tarde? 😉</p>
            <div className="flex flex-col gap-2">
              <Button asChild size="lg" variant="secondary">
                <a href={confirmarEn('Cuéntame para el almuerzo (llego entre 12:00 y 14:00)')} target="_blank" rel="noopener"><MessageCircle className="w-5 h-5 mr-2" /> Almuerzo · llego entre 12:00 y 14:00</a>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a href={confirmarEn('Cuéntame para la tarde (llego entre 17:30 y 19:00)')} target="_blank" rel="noopener"><MessageCircle className="w-5 h-5 mr-2" /> Tarde · llego entre 17:30 y 19:00</a>
              </Button>
            </div>
            <p className="text-sm text-primary-foreground/90">¿Necesitas llegar más tarde? <a className="underline font-medium" href={llegoTarde} target="_blank" rel="noopener">Escríbeme y coordinamos</a></p>
            <p className="text-sm text-primary-foreground/90 pt-2">Y guárdalo en tu calendario:</p>
            <div className="flex flex-wrap justify-center gap-2">
              <Button asChild size="sm" variant="secondary"><a href={GCAL} target="_blank" rel="noopener"><CalendarPlus className="w-4 h-4 mr-2" /> Google Calendar</a></Button>
              <Button asChild size="sm" variant="secondary"><a href={`${import.meta.env.BASE_URL}cumple.ics`} download="cumpleanos-26-diciembre.ics"><CalendarPlus className="w-4 h-4 mr-2" /> iPhone / Outlook</a></Button>
            </div>
          </div>
        </div>
      </div>

      <section className="container mx-auto px-4 pb-16 max-w-5xl">
        <h2 className="text-2xl font-heading font-semibold text-foreground mb-4 text-center">Nos vemos frente al mar 🌅</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[parrilla, terraza, ceviche].map((src, i) => (
            <img key={src} src={src} alt="Atardeceres en El Quisco" loading="lazy" className={`w-full aspect-[4/3] object-cover rounded-xl ${i === 2 ? 'col-span-2 sm:col-span-1' : ''}`} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Cumple;
