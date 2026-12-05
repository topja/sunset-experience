// Crea dist/cumple/index.html con su propia vista previa (WhatsApp, Instagram, etc.)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
let html = readFileSync('dist/index.html', 'utf8');
const title = '¡Te invito a mi cumpleaños! 🎂';
const desc = 'Sábado 26 de diciembre, de 12:00 a 00:00 hrs en El Quisco. Piscina, playa y atardecer frente al mar. Confirma tu asistencia aquí.';
const img = 'https://sunsetexperience.cl/og-cumple.jpg';
const url = 'https://sunsetexperience.cl/cumple/';
html = html
  .replace(/<title>.*?<\/title>/s, `<title>${title}</title>`)
  .replace(/(<meta name="description" content=")[^"]*/, `$1${desc}`)
  .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
  .replace(/(<meta property="og:description" content=")[^"]*/, `$1${desc}`)
  .replace(/https:\/\/sunsetexperience\.cl\/og-image\.jpg/g, img)
  .replace('<meta property="og:type" content="website" />', `<meta property="og:type" content="website" />\n    <meta property="og:url" content="${url}" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />`);
mkdirSync('dist/cumple', { recursive: true });
writeFileSync('dist/cumple/index.html', html);
console.log('dist/cumple/index.html listo');
