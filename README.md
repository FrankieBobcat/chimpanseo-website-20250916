# ChimpanSEO Website

Un sitio web profesional para servicios de SEO construido con tecnologías modernas.

## 🚀 Tecnologías Utilizadas

### Frontend
- **React 18** con TypeScript para desarrollo type-safe
- **Wouter** para routing del lado cliente
- **Tailwind CSS** + **shadcn/ui** para estilizado moderno
- **TanStack Query** para manejo de estado del servidor
- **React Hook Form** + **Zod** para formularios validados
- **Vite** para desarrollo rápido y builds optimizados

### Backend
- **Node.js** + **Express.js** para API RESTful
- **TypeScript** para consistencia en todo el stack
- **Drizzle ORM** para operaciones de base de datos type-safe

### Base de Datos
- **PostgreSQL** con Neon serverless
- **Drizzle Kit** para migraciones de esquema

### Características SEO
- Meta tags comprensivas y Open Graph
- Structured data con JSON-LD
- Sitemap y robots.txt
- Imágenes optimizadas y lazy loading
- Diseño responsive mobile-first

## 🛠️ Instalación y Desarrollo

```bash
# Clonar el repositorio
git clone https://github.com/FrankieBobcat/chimpanseo-website-20250916.git
cd chimpanseo-website-20250916

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

## 📁 Estructura del Proyecto

```
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/     # Componentes reutilizables
│   │   ├── pages/          # Páginas de la aplicación
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utilidades y configuración
│   └── public/             # Assets estáticos
├── server/                 # Backend Express
│   ├── index.ts           # Servidor principal
│   ├── routes.ts          # Rutas de la API
│   └── storage.ts         # Interfaz de almacenamiento
└── shared/                 # Esquemas compartidos
    └── schema.ts          # Tipos de datos con Drizzle
```

## 🌟 Características

- **Diseño Responsive**: Funciona perfectamente en móvil, tablet y desktop
- **Optimización SEO**: Implementación completa de mejores prácticas SEO
- **Performance**: Carga rápida con lazy loading y optimizaciones de Vite
- **Accesibilidad**: Cumple con estándares WCAG
- **Type Safety**: TypeScript en todo el stack
- **Formularios Validados**: Validación robusta con Zod
- **Manejo de Estado**: TanStack Query para cache inteligente

## 📝 Licencia

Este proyecto está bajo la Licencia MIT.

## 👨‍💻 Desarrollado por

ChimpanSEO - Especialistas en optimización para motores de búsqueda.
