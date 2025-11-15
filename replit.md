# Dev Filter Technology - Industrial Filtration Website

## Overview

This is a modern, premium website for Dev Filter Technology, an industrial filtration solutions company. The application is built as a full-stack web application featuring a visually rich, animated frontend showcasing industrial filtration products (filter bags, cages, cartridges, dust collectors, etc.) with detailed product pages, company information, and a contact form.

The website emphasizes modern design aesthetics with glass-morphism effects, smooth GSAP animations, gradient overlays, and a professional B2B/industrial look inspired by premium technology companies.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server with HMR (Hot Module Replacement)
- **Wouter** for lightweight client-side routing instead of React Router
- **React Query (TanStack Query)** for server state management and API data fetching

**UI Component System**
- **shadcn/ui** component library built on Radix UI primitives
- Components follow the "New York" style variant with customized theming
- **Tailwind CSS** for utility-first styling with extensive custom configuration
- Custom design system with HSL-based color variables supporting light/dark modes
- Typography system using Inter (body) and Poppins (headings) fonts

**Animation & Interactions**
- **GSAP (GreenSock Animation Platform)** with ScrollTrigger plugin for scroll-based animations
- Animated hero sections, product cards, timeline components, and page transitions
- Staggered entrance animations and parallax effects on floating product images

**Design Approach**
- Glass-morphism UI elements (semi-transparent backgrounds, backdrop blur effects)
- Gradient overlays and soft color transitions
- Spacious layouts with consistent spacing using Tailwind's spacing scale
- Premium B2B aesthetic balancing minimalism with industrial sophistication
- Responsive design with mobile-first approach

### Backend Architecture

**Server Framework**
- **Express.js** as the HTTP server framework
- **TypeScript** with ESM (ES Modules) for modern JavaScript syntax
- Custom middleware for request logging and JSON body parsing
- Development mode integrates Vite middleware for SSR-style serving of React app

**API Structure**
- RESTful API endpoint: `POST /api/contact` for contact form submissions
- Request validation using **Zod** schemas from shared types
- Centralized error handling with appropriate HTTP status codes
- API responses follow consistent JSON structure with success/error indicators

**Development Experience**
- Hot reload in development via Vite integration
- Request/response logging middleware with duration tracking
- Separate build process for client (Vite) and server (esbuild)
- TypeScript path aliases for clean imports (`@/`, `@shared/`, `@assets/`)

### Data Architecture

**Data Storage Pattern**
- Currently uses **in-memory data structures** for product catalog
- Products defined as TypeScript interfaces in `shared/schema.ts`
- Static product data array (PRODUCTS) with 7 filtration product categories
- No active database queries in current implementation

**Database Configuration (Prepared)**
- **Drizzle ORM** configured for PostgreSQL
- Connection ready for **Neon Database** (serverless Postgres)
- Schema file structure in place at `shared/schema.ts`
- Migration system configured via `drizzle-kit` pointing to `./migrations` directory
- Environment variable `DATABASE_URL` required for database connection

**Data Models**
- Product schema with comprehensive fields: id, name, slug, category, tagline, description, image path, features array, technical details, applications
- Contact form schema with validation: name (min 2 chars), phone (min 10 chars), description (min 10 chars)

### Email Integration Architecture

**Email Service**
- **Google Gmail API** integration for sending contact form submissions
- Uses OAuth2 authentication via Google API client library
- Connection managed through Replit's connector system
- Access token caching with automatic refresh logic
- Email composition and sending handled in `server/gmail.ts`

**Authentication Flow**
- OAuth credentials fetched from Replit Connectors API
- Token renewal handled automatically when expired
- Environment-based identity tokens (`REPL_IDENTITY` or `WEB_REPL_RENEWAL`)
- Secure credential management through Replit's secrets system

## External Dependencies

### Third-Party UI Libraries
- **Radix UI** - Headless UI component primitives (accordion, dialog, dropdown, popover, tabs, toast, etc.)
- **shadcn/ui** - Pre-styled component library built on Radix
- **Lucide React** - Icon library for UI icons
- **cmdk** - Command menu component
- **Embla Carousel** - Carousel/slider component
- **Vaul** - Drawer component library

### Development & Build Tools
- **TypeScript** - Type checking and compilation
- **Vite** - Frontend build tool and dev server
- **esbuild** - Fast JavaScript bundler for server code
- **PostCSS** with Autoprefixer - CSS processing
- **Tailwind CSS** - Utility-first CSS framework

### Animation Libraries
- **GSAP (GreenSock)** - Professional-grade JavaScript animation library
- **ScrollTrigger** - GSAP plugin for scroll-based animations

### Data & State Management
- **TanStack React Query** - Server state management and data fetching
- **React Hook Form** - Form state management with validation
- **Zod** - Schema validation for forms and API
- **Drizzle Zod** - Zod schema generation from Drizzle ORM models

### Database & ORM
- **Drizzle ORM** - TypeScript ORM for PostgreSQL
- **Neon Database Serverless** - Serverless PostgreSQL driver
- **connect-pg-simple** - PostgreSQL session store (configured but unused)

### API & External Services
- **Google APIs (googleapis)** - Gmail API integration for email sending
- OAuth2 authentication for Google services
- Replit Connectors API for managing external service connections

### Utility Libraries
- **date-fns** - Date manipulation and formatting
- **clsx** & **tailwind-merge** - Conditional className utilities
- **class-variance-authority** - Component variant handling
- **nanoid** - Unique ID generation

### Replit-Specific Integrations
- **@replit/vite-plugin-runtime-error-modal** - Error overlay in development
- **@replit/vite-plugin-cartographer** - Development tooling (conditional)
- **@replit/vite-plugin-dev-banner** - Development banner (conditional)