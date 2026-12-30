// Crea un borrador en borradores/ (no se sube a GitHub): npm run nuevo -- "Título del texto" [articulo|writeup] [es|en]
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';

const [title, type = 'writeup', lang = 'es'] = process.argv.slice(2);
if (!title || !['articulo', 'writeup'].includes(type) || !['es', 'en'].includes(lang)) {
  console.error('Uso: npm run nuevo -- "Título" [articulo|writeup] [es|en]');
  process.exit(1);
}
const slug = title.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const file = `borradores/${lang}/${slug}.md`;
mkdirSync(`borradores/${lang}`, { recursive: true });
if (existsSync(file)) {
  console.error(`Ya existe ${file}`);
  process.exit(1);
}
const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const body = readFileSync('plantillas/writeup.md', 'utf8')
  .replace('Nombre del reto', JSON.stringify(title))
  .replace('{{fecha}}', date)
  .replace('{{tipo}}', type);
writeFileSync(file, body);
console.log(`Creado ${file}. Cuando esté listo: npm run publicar -- ${slug}`);
