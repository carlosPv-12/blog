# blog.capeva26.com

Blog personal hecho con **Astro** (generador de webs estáticas) y publicado en **GitHub Pages** (alojamiento gratis). Español en `/`, inglés en `/en/`.

## Verlo en tu PC

Necesitas Node 22.12 o más nuevo.

```powershell
npm install
npm run dev
```
Abre http://localhost:4321. Aquí los borradores **sí** se ven.

## Publicarlo (una sola vez)

1. En GitHub crea un repositorio **público** y vacío llamado `blog`.
2. En esta carpeta (las dos primeras líneas colocan el archivo que publica la web; léelo antes):
   ```powershell
   mkdir .github\workflows -Force
   move plantillas\deploy.yml .github\workflows\deploy.yml
   git init -b main
   git add .
   git commit -m "feat: blog inicial"
   git remote add origin https://github.com/carlosPv-12/blog.git
   git push -u origin main
   ```
3. En el repositorio: **Settings → Pages → Source: GitHub Actions**.
4. En el panel donde gestionas el dominio `capeva26.com`, añade un registro DNS (la agenda que dice a dónde apunta cada nombre):
   | Tipo | Nombre | Valor |
   | --- | --- | --- |
   | CNAME | `blog` | `carlosPv-12.github.io` |
5. Otra vez en **Settings → Pages**: en *Custom domain* escribe `blog.capeva26.com` y, cuando lo permita, marca **Enforce HTTPS**.
6. En la pestaña **Actions**, lanza "Publicar en GitHub Pages" si no lo hizo solo.

Recomendado: verifica el dominio en tu cuenta de GitHub (Settings de tu perfil → Pages) para que nadie más pueda usarlo.

## Escribir

```powershell
npm run nuevo -- "Mi primer writeup"              # writeup en español
npm run nuevo -- "Week one" articulo en           # artículo en inglés
```
- Cambia `draft: true` por `draft: false` cuando quieras publicarlo, y haz `git push`.
- Para enlazar las dos versiones de un texto, dales **el mismo nombre de archivo** en `es/` y `en/`.

## Cambiar cosas

| Qué | Dónde |
| --- | --- |
| Textos, hitos de la ruta, proyectos, "Sobre mí" | `src/data/site.ts` |
| Marcar un hito conseguido | `done: true` en ese hito |
| Colores y tipografía | `src/styles/global.css` (arriba del todo) |

## Antes de publicar un writeup
- Sin contraseñas, respuestas literales de retos ni datos de terceros.
- Respeta las normas de la plataforma (algunas no permiten publicar soluciones).
