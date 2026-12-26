# ☕ Socios Café

[![CI](https://github.com/jbeleno/socios-cafe/actions/workflows/ci.yml/badge.svg)](https://github.com/jbeleno/socios-cafe/actions/workflows/ci.yml)
[![Astro](https://img.shields.io/badge/Astro-7-FF5D01?style=flat-square&logo=astro&logoColor=white)](https://astro.build/)
[![Preact](https://img.shields.io/badge/Preact-11-673AB8?style=flat-square&logo=preact&logoColor=white)](https://preactjs.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)

Tienda de una marca de café de Neiva: catálogo con ficha por café, pedido, Club de suscripción y la historia detrás.

![Las seis bolsas de Socios Café en un estante](public/og.png)

🌐 **Live:** [socios-cafe.vercel.app](https://socios-cafe.vercel.app)

---

## ✨ Sobre el proyecto

Sitio frontend personal construido para un amigo dueño de una cafetería local. El objetivo era explorar un flujo de trabajo asistido por IA de extremo a extremo:

- 🎨 **Diseño** generado con [Google Stitch](https://stitch.withgoogle.com/) (de bocetos a layout).
- 🤖 **Implementación** con [Claude Code](https://www.anthropic.com/claude-code) operando con autonomía amplia para scaffolding y composición de componentes.
- 🚀 **Despliegue** continuo en Vercel.

Es un proyecto pequeño, con foco en presentación visual y aprendizaje de herramientas de IA aplicadas al desarrollo frontend.

## 🛠️ Tech Stack

| Categoría           | Tecnología                                                |
| ------------------- | --------------------------------------------------------- |
| Framework           | Astro 7, con colecciones de contenido tipadas             |
| UI interactiva      | Preact 11                                                 |
| Estilos             | Tailwind CSS 4 (vía `@tailwindcss/vite`) y tokens propios |
| Estado              | Nanostores, guardado en el navegador                      |
| Lenguaje            | TypeScript estricto                                       |
| Tests               | Vitest, Playwright y axe                                  |
| Hosting             | Vercel                                                    |
| Diseño              | Google Stitch                                             |
| Asistente de código | Claude Code                                               |

## 🔧 Dónde se cambia cada cosa

| Quiero cambiar                                    | Fichero                                            |
| ------------------------------------------------- | -------------------------------------------------- |
| WhatsApp, Instagram, correo, barrios y domicilio  | [`src/config/business.ts`](src/config/business.ts) |
| Un café: precio, textos, agotado, proceso, finca… | `src/content/coffees/<café>.yaml`                  |
| Los planes del Club y su descuento                | `src/content/plans.yaml`                           |
| Las preguntas frecuentes                          | `src/content/faq.yaml`                             |
| Colores, tipografía y radios                      | `src/styles/tokens.css`                            |

Mientras WhatsApp y el correo estén vacíos, la web escribe el pedido y ofrece copiarlo o compartirlo. Al poner el número, los mismos botones abren WhatsApp con el mensaje listo.

Un café nuevo es un fichero más en `src/content/coffees/`: aparece solo en la portada, la tienda, el Club y el sitemap, con su propia página. El esquema de `src/content.config.ts` avisa si falta un dato o está mal escrito, y la ficha solo enseña lo que se sabe.

## 🏗️ Estructura

```
src/
├── config/       # Datos del negocio
├── content/      # Cafés, planes y preguntas (YAML)
├── domain/       # Precios, carrito, Club y mensaje del pedido: funciones puras
├── stores/       # Lo que se guarda en el navegador
├── lib/          # Lectura del catálogo, datos estructurados y enlaces
├── components/   # Por tema: site, coffee, cart, order y club
├── layouts/      # Plantilla común de las páginas
├── pages/        # Rutas
└── styles/       # Tokens y una hoja por pieza
tests/            # Vitest (dominio y stores) y e2e (Playwright)
```

Cómo encajan las piezas y el modelo de datos: [docs/arquitectura.md](docs/arquitectura.md).

## 🚀 Instalación

Requisitos: **Node.js 24** (mínimo 22.23.4) y npm.

1. Clona el repositorio.

   ```bash
   git clone https://github.com/jbeleno/socios-cafe.git
   cd socios-cafe
   ```

2. Instala las dependencias del lockfile.

   ```bash
   npm ci
   ```

3. Arranca el servidor local.

   ```bash
   npm run dev
   ```

4. Abre <http://localhost:4321>, entra en la tienda y agrega un café: se abre tu pedido.

No hace falta ningún archivo `.env`.

### Problemas típicos

- **`npm ci` avisa `EBADENGINE` o Astro no arranca:** la versión de Node es antigua. Con nvm: `nvm install && nvm use` (lee `.nvmrc`).
- **El puerto 4321 está ocupado:** Astro usa otro y lo imprime en la terminal.

| Comando            | Acción                                                         |
| :----------------- | :------------------------------------------------------------- |
| `npm run dev`      | Servidor local                                                 |
| `npm run check`    | Revisión de tipos con `astro check`                            |
| `npm run lint`     | ESLint y formato; `npm run format` lo arregla                  |
| `npm test`         | Tests del dominio y de los stores, con cobertura mínima        |
| `npm run test:e2e` | Build y recorrido en un navegador real; en local usa tu Chrome |
| `npm run build`    | Build de producción a `./dist/`                                |
| `npm run preview`  | Preview del build antes de desplegar                           |

## 🚢 Despliegue

Push a `main` → deploy automático en Vercel.

---

## 📝 Notas

- Proyecto personal, no comercial.
- No hay backend ni pagos: el pedido y la suscripción son un mensaje que envía la persona. El carrito y las preferencias se guardan en su navegador (`localStorage`); el nombre y la dirección no se guardan.
- Pendiente: integración con [Claude Design](https://claude.ai/) para variantes generativas de UI.

## 📄 Licencia

Personal / educativo.
