# ChimpanSEO Website

## Overview

ChimpanSEO is a modern, full-stack SEO services website built with React, Express, and PostgreSQL. The application provides a professional platform for showcasing SEO services, including detailed service descriptions, client testimonials, blog content, and contact forms. The website emphasizes performance, accessibility, and SEO best practices while maintaining a clean, professional design focused on the ChimpanSEO brand.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Routing**: Wouter for lightweight client-side routing with support for dynamic routes and navigation
- **Styling**: Tailwind CSS with a custom design system based on green color palette (#8cc63f primary)
- **UI Components**: Radix UI primitives with shadcn/ui components for consistent, accessible interface elements
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript throughout the entire application for consistency and type safety
- **Development**: tsx for TypeScript execution in development mode
- **API Structure**: RESTful endpoints prefixed with `/api` for clear separation from static assets
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes

### Database Architecture
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Database**: PostgreSQL with Neon serverless database integration
- **Migrations**: Drizzle Kit for schema migrations and database versioning
- **Connection**: Neon serverless driver for optimal serverless deployment compatibility
- **Storage Interface**: Abstracted storage layer with in-memory fallback for development

### Design System
- **Theme**: Professional green-based color scheme with CSS custom properties
- **Typography**: Inter font family for modern, readable text
- **Components**: Reusable UI components built on Radix UI primitives
- **Responsive**: Mobile-first responsive design with Tailwind CSS breakpoints
- **Accessibility**: WCAG compliance with proper ARIA labels and keyboard navigation

### SEO Optimization
- **Meta Tags**: Comprehensive meta tags including Open Graph and Twitter Card markup
- **Structured Data**: JSON-LD schema markup for organization information
- **Performance**: Optimized images, lazy loading, and efficient bundling
- **Sitemap**: Robots.txt and sitemap configuration for search engine crawling
- **PWA**: Progressive Web App features with manifest.json and service worker capabilities

## External Dependencies

### Core Framework Dependencies
- **@vitejs/plugin-react**: React integration for Vite build system
- **express**: Node.js web framework for server-side routing and middleware
- **wouter**: Lightweight routing library for client-side navigation

### Database and ORM
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: CLI tools for database migrations and schema management
- **@neondatabase/serverless**: Neon PostgreSQL serverless database driver
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### UI and Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for creating variant-based component APIs
- **clsx**: Utility for constructing className strings conditionally

### State Management and Forms
- **@tanstack/react-query**: Server state management and data fetching
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **zod**: TypeScript-first schema validation

### Development and Build Tools
- **typescript**: TypeScript compiler and language support
- **tsx**: TypeScript execution environment for Node.js
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-***: Replit-specific Vite plugins for enhanced development experience

### Utility Libraries
- **date-fns**: Modern JavaScript date utility library
- **nanoid**: URL-safe unique string ID generator
- **cmdk**: Command palette component for enhanced user experience