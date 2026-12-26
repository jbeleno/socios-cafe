# ☕ Socios Café

[![CI](https://github.com/jbeleno/socios-cafe/actions/workflows/ci.yml/badge.svg)](https://github.com/jbeleno/socios-cafe/actions/workflows/ci.yml)
[![Astro](https://img.shields.io/badge/Astro-7-FF5D01?style=flat-square&logo=astro&logoColor=white)](https://astro.build/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)

Frontend showcase para una pequeña cafetería: landing simple, presentación de productos y experiencia visual cuidada.

🌐 **Live:** [socios-cafe.vercel.app](https://socios-cafe.vercel.app)

---

## ✨ Sobre el proyecto

Sitio frontend personal construido para un amigo dueño de una cafetería local. El objetivo era explorar un flujo de trabajo asistido por IA de extremo a extremo:

- 🎨 **Diseño** generado con [Google Stitch](https://stitch.withgoogle.com/) (de bocetos a layout).
- 🤖 **Implementación** con [Claude Code](https://www.anthropic.com/claude-code) operando con autonomía amplia para scaffolding y composición de componentes.
- 🚀 **Despliegue** continuo en Vercel.

Es un proyecto pequeño, con foco en presentación visual y aprendizaje de herramientas de IA aplicadas al desarrollo frontend.

## 🛠️ Tech Stack

| Categoría | Tecnología |
|-----------|------------|
| Framework | Astro 7 (con integración React) |
| UI | React 19 |
| Estilos | Tailwind CSS 4 (vía `@tailwindcss/vite`) |
| Estado | Nanostores |
| Lenguaje | TypeScript |
| Hosting | Vercel |
| Diseño | Google Stitch |
| Asistente de código | Claude Code |

## 🏗️ Estructura

```
/
├── public/                # Assets estáticos
├── src/
│   ├── components/        # Componentes Astro / React
│   ├── layouts/           # Plantilla común de las páginas
│   ├── pages/             # Rutas: inicio, tienda, club, nosotros y carrito
│   ├── stores/            # Carrito (Nanostores)
│   └── styles/            # global.css, con el tema de Tailwind
├── tests/                 # Tests del carrito (Vitest)
├── astro.config.mjs       # Configuración de Astro y del plugin de Tailwind
└── package.json
```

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

4. Abre <http://localhost:4321>, entra en la tienda y agrega un café: se abre el carrito lateral.

No hace falta ningún archivo `.env`.

### Problemas típicos

- **`npm ci` avisa `EBADENGINE` o Astro no arranca:** la versión de Node es antigua. Con nvm: `nvm install && nvm use` (lee `.nvmrc`).
- **El puerto 4321 está ocupado:** Astro usa otro y lo imprime en la terminal.

| Comando | Acción |
| :------ | :----- |
| `npm run dev` | Servidor local |
| `npm run check` | Revisión de tipos con `astro check` |
| `npm test` | Tests del carrito |
| `npm run build` | Build de producción a `./dist/` |
| `npm run preview` | Preview del build antes de desplegar |

## 🚢 Despliegue

Push a `main` → deploy automático en Vercel.

---

## 📝 Notas

- Proyecto personal, no comercial.
- No hay backend ni pagos: los botones de pedido y de suscripción son de muestra. El carrito se guarda en el navegador (`localStorage`).
- Pendiente: integración con [Claude Design](https://claude.ai/) para variantes generativas de UI.

## 📄 Licencia

Personal / educativo.
