# Lydia Castro · Portfolio

Portfolio de Lydia Castro, diseñadora gráfica e ilustradora. Hecho con [Astro](https://astro.build), editable desde `/admin` con [Decap CMS](https://decapcms.org) y publicado gratis en [Vercel](https://vercel.com).

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:4321
npm run cms        # (en otra terminal) para usar /admin en local sin login
```

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Colores, tipografía y layout (tokens) | `src/styles/global.css` |
| Proyectos (uno por archivo) | `src/content/projects/*.md` |
| Textos de Home, About, Services y contacto | `src/data/*.json` |
| Imágenes | `public/uploads/` |
| Configuración del CMS | `public/admin/config.yml` |

## Publicar en Vercel (una sola vez)

1. En Vercel: **Add New → Project**, importa `gatang17/lydia`. Astro se detecta solo. Ponle de nombre `lydiacastro` para que quede en `lydiacastro.vercel.app`.
2. En GitHub: **Settings → Developer settings → OAuth Apps → New OAuth App**
   - Homepage URL: `https://lydiacastro.vercel.app`
   - Authorization callback URL: `https://lydiacastro.vercel.app/api/callback`
3. En Vercel, **Settings → Environment Variables**: agrega `GITHUB_CLIENT_ID` y `GITHUB_CLIENT_SECRET` de esa OAuth App, y vuelve a desplegar.
4. Si el dominio final es otro, cambia `site_url` en `public/admin/config.yml` y `SITE_URL` en Vercel.

## Cómo edita Lydia

1. Lydia necesita una cuenta de GitHub. Invítala como colaboradora del repo (**Settings → Collaborators**).
2. Entra a `https://lydiacastro.vercel.app/admin` y pulsa **Login with GitHub**.
3. En **Projects** crea o edita proyectos (título, categoría, portada, imágenes). En **Pages & settings** cambia textos, foto, email y redes.
4. Al guardar, el cambio se publica solo en ~1 minuto.

## Contenido provisional

Las imágenes y textos se sacaron de su sitio actual (folioworkk.wordpress.com). Los títulos de proyectos, las descripciones, el email (`hello@example.com`) y los textos de servicios son provisionales: hay que revisarlos con Lydia.
