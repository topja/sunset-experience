import { Link } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Clock, MapPin, Gift, BedDouble, MessageCircle, Waves } from 'lucide-react';
import { Button } from '@/components/ui/button';
import invitacion from '@/assets/cumple-invitacion.jpg';

// ✏️ Datos de la invitación: cambia aquí la dirección, los regalos o el WhatsApp.
const DIRECCION = 'Sendero Morgan 293, El Quisco';
const WHATSAPP = '56991748857';
const REGALOS = [
  'Un vino o espumante para brindar al atardecer',
  'Algo rico para la parrilla o para picar',
  'O simplemente tu presencia: es el mejor regalo',
];

const Cumple = () => {
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DIRECCION + ', Chile')}`;
  const waze = `https://waze.com/ul?q=${encodeURIComponent(DIRECCION + ', Chile')}`;
  const confirmar = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('¡Hola! Confirmo mi asistencia a tu cumpleaños del sábado 26 de diciembre 🎉')}`;
  const alojamiento = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('¡Hola! Me gustaría quedarme el fin de semana del cumpleaños, ¿me ayudas con alojamiento? 🏖️')}`;

  const Item = ({ icon: Icon, title, children }: { icon: typeof MapPin; title: string; children: React.ReactNode }) => (
    <div className="rounded-2xl bg-card border border-border p-6 shadow-soft">
      <div className="flex items-center gap-3 mb-3">
        <span className="grid place-items-center w-10 h-10 rounded-full bg-primary/10 text-primary"><Icon className="w-5 h-5" /></span>
        <h2 className="text-xl font-heading font-semibold text-foreground">{title}</h2>
      </div>
      <div className="text-muted-foreground space-y-3">{children}</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-5xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="w-4 h-4" /> Sunset Experience
        </Link>
      </div>

      <div className="container mx-auto px-4 pb-16 max-w-5xl grid md:grid-cols-2 gap-8 items-start">
        <img src={invitacion} alt="Invitación a mi cumpleaños, sábado 26 de diciembre" className="w-full rounded-2xl shadow-lg md:sticky md:top-6" />

        <div className="space-y-5">
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">¡Te invito a mi cumpleaños! 🎂</h1>

          <Item icon={CalendarDays} title="Cuándo">
            <p className="flex items-center gap-2"><CalendarDays className="w-4 h-4" /> Sábado 26 de diciembre</p>
            <p className="flex items-center gap-2"><Clock className="w-4 h-4" /> A contar de mediodía</p>
          </Item>

          <Item icon={MapPin} title="Dónde">
            <p className="text-foreground font-medium">{DIRECCION}</p>
            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm" variant="outline"><a href={mapa} target="_blank" rel="noopener">Abrir en Google Maps</a></Button>
              <Button asChild size="sm" variant="outline"><a href={waze} target="_blank" rel="noopener">Abrir en Waze</a></Button>
            </div>
          </Item>

          <Item icon={Waves} title="Qué traer">
            <p>Traje de baño y toalla: ¡habrá piscina! También bloqueador y algo abrigado para el atardecer.</p>
          </Item>

          <Item icon={Gift} title="Si me quieres regalar algo">
            <ul className="list-disc pl-5 space-y-1">
              {REGALOS.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </Item>

          <Item icon={BedDouble} title="¿Te quedas el fin de semana?">
            <p>Avísame y te ayudo a buscar alojamiento en la playa.</p>
            <Button asChild size="sm" variant="outline"><a href={alojamiento} target="_blank" rel="noopener">Pedir ayuda con alojamiento</a></Button>
          </Item>

          <div className="rounded-2xl bg-primary text-primary-foreground p-6 text-center space-y-3">
            <p className="text-lg font-semibold">Confirma tu asistencia hasta el 5 de diciembre</p>
            <Button asChild size="lg" variant="secondary">
              <a href={confirmar} target="_blank" rel="noopener"><MessageCircle className="w-5 h-5 mr-2" /> Confirmar por WhatsApp</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cumple;
