// Pasa un borrador a la web: npm run publicar -- nombre-del-archivo
import { readFileSync, writeFileSync, existsSync, rmSync, mkdirSync } from 'node:fs';

const slug = (process.argv[2] ?? '').replace(/\.md$/, '');
if (!/^[a-z0-9-]+$/.test(slug)) {
  console.error('Uso: npm run publicar -- nombre-del-archivo (sin .md)');
  process.exit(1);
}
let n = 0;
for (const lang of ['es', 'en']) {
  const from = `borradores/${lang}/${slug}.md`, to = `src/content/posts/${lang}/${slug}.md`;
  if (!existsSync(from)) continue;
  if (existsSync(to)) { console.error(`Ya existe ${to}. No se toca.`); continue; }
  mkdirSync(`src/content/posts/${lang}`, { recursive: true });
  writeFileSync(to, readFileSync(from, 'utf8').replace(/^draft: true\s*$/m, 'draft: false'));
  rmSync(from);
  console.log(`Listo ${to}`);
  n++;
}
console.log(n ? 'Ahora: git add . && git commit -m "post: ..." && git push' : `No encuentro ${slug} en borradores/`);
