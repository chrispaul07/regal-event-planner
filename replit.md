# Regal Events Planners - Project Documentation

## Overview

Regal Events Planners is a luxury event planning website built as a modern full-stack web application. The platform showcases the company's services in wedding planning, corporate events, private celebrations, and destination events. The application features a sophisticated dark-themed design with royal purple and gold accents, reflecting the premium nature of the brand.

The project is built using React with TypeScript for the frontend, Express.js for the backend, and is configured for deployment on Replit. It includes a complete static website with multiple pages (Home, About, Services, Gallery, Contact) and a contact form submission system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Single Page Application (SPA) architecture using Wouter for client-side routing
- Component-based architecture with reusable UI elements

**UI Component System**
- shadcn/ui component library configured in "new-york" style
- Radix UI primitives for accessible, headless UI components
- Tailwind CSS for utility-first styling with custom design tokens
- Custom color palette defined in CSS variables supporting light/dark modes
- Design system based on luxury brand aesthetics (royal purple #2C004E, gold #D4AF37)

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management and API data fetching
- React Hook Form with Zod for form validation and management
- Custom hooks for mobile detection and toast notifications

**Styling & Animation**
- Tailwind CSS with custom configuration for brand-specific design tokens
- Framer Motion for smooth animations and transitions
- Google Fonts integration (Playfair Display for headings, Poppins for body text)
- Responsive design with mobile-first approach

### Backend Architecture

**Server Framework**
- Express.js server handling API routes and serving the built frontend
- Custom middleware for request logging and error handling
- RESTful API endpoints for contact form submissions

**API Design**
- POST /api/contact - Accepts contact form submissions with validation
- GET /api/contact - Retrieves all contact messages (admin functionality)
- JSON request/response format with success/error status indicators

**Data Layer**
- In-memory storage implementation (MemStorage class) for contact messages
- Interface-based storage design (IStorage) allowing for future database integration
- Drizzle ORM configured for PostgreSQL (infrastructure prepared but not yet implemented)

**Development Environment**
- Development mode with Vite middleware integration for HMR
- Production mode serving static built files
- Replit-specific plugins for runtime error handling and development tools

### Database Schema

**Contact Messages Table** (Defined but not yet connected)
- PostgreSQL schema defined using Drizzle ORM
- Fields: id (UUID primary key), name (text), email (text), message (text), createdAt (timestamp)
- Validation schema using Zod for runtime type checking
- Email validation, minimum length requirements for name and message

**Database Configuration**
- Drizzle Kit configured for PostgreSQL dialect
- Migration directory: ./migrations
- Schema file: ./shared/schema.ts
- Ready for database provisioning via DATABASE_URL environment variable

### Routing & Navigation

**Client-Side Routing**
- Wouter library for lightweight client-side routing
- Routes: / (Home), /about, /services, /gallery, /contact
- 404 page for unmatched routes
- Sticky navigation bar with active state indicators

**Server-Side Routing**
- Express routes separated from server setup for modularity
- API routes prefixed with /api
- Static file serving in production mode
- Vite development server integration in development mode

## External Dependencies

### Core Framework Dependencies
- **React & React DOM**: UI library and DOM rendering
- **Express**: Backend web server framework
- **Vite**: Frontend build tool and development server
- **TypeScript**: Type-safe development environment

### UI Component Libraries
- **Radix UI**: Collection of headless, accessible UI primitives (@radix-ui/react-*)
- **shadcn/ui**: Pre-built component system based on Radix UI
- **Lucide React**: Icon library for UI elements
- **Framer Motion**: Animation library for smooth transitions
- **Embla Carousel**: Carousel/slider component for gallery

### Form & Validation
- **React Hook Form**: Form state management and validation
- **Zod**: Schema validation library
- **@hookform/resolvers**: Integration between React Hook Form and Zod

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS & Autoprefixer**: CSS processing
- **class-variance-authority**: Utility for creating variant-based component styles
- **clsx & tailwind-merge**: Conditional className utilities

### Database & ORM
- **Drizzle ORM**: TypeScript ORM for SQL databases
- **@neondatabase/serverless**: PostgreSQL serverless driver
- **Drizzle Zod**: Integration between Drizzle and Zod for schema validation
- **Drizzle Kit**: CLI for database migrations and schema management

### State Management & Data Fetching
- **@tanstack/react-query**: Server state management and data synchronization
- **Wouter**: Lightweight client-side routing library

### Utilities
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **cmdk**: Command menu component

### Development Tools
- **@replit/vite-plugin-runtime-error-modal**: Runtime error overlay for Replit
- **@replit/vite-plugin-cartographer**: Replit development tool
- **@replit/vite-plugin-dev-banner**: Development environment banner
- **tsx**: TypeScript execution for development server
- **esbuild**: JavaScript bundler for production builds

### Future Integrations
The application is configured to support:
- PostgreSQL database connection (schema defined, awaiting DATABASE_URL)
- Session management with connect-pg-simple (package installed)
- Potential authentication system (infrastructure in place)