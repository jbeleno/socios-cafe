# ☕ Socios Café

[![Astro](https://img.shields.io/badge/Astro-6.0-FF5D01?style=flat-square&logo=astro&logoColor=white)](https://astro.build/)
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
| Framework | Astro 6 (con integración React) |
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
│   └── pages/             # Rutas (index.astro, etc.)
├── astro.config.mjs       # Configuración de Astro
├── tailwind.config        # Configuración Tailwind (vía Vite plugin)
└── package.json
```

## 🚀 Comandos

Requiere **Node.js >= 22.12**.

| Comando | Acción |
| :------ | :----- |
| `npm install` | Instalar dependencias |
| `npm run dev` | Servidor local en `http://localhost:4321` |
| `npm run build` | Build de producción a `./dist/` |
| `npm run preview` | Preview del build antes de desplegar |

## 🚢 Despliegue

Push a `main` → deploy automático en Vercel.

---

## 📝 Notas

- Proyecto personal, no comercial.
- Pendiente: integración con [Claude Design](https://claude.ai/) para variantes generativas de UI.

## 📄 Licencia

Personal / educativo.
