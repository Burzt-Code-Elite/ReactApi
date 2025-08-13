# React + Express Fullstack Application

## Overview

This is a modern fullstack web application built with React (frontend) and Express.js (backend). The project uses a monorepo structure with separate client and server directories, featuring a PostgreSQL database with Drizzle ORM, shadcn/ui components, and TanStack Query for state management. The application is configured for both development and production environments with Vite as the build tool.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and optimized builds
- **UI Components**: shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation through @hookform/resolvers

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with JSON responses
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Request Processing**: Built-in Express middleware for JSON and URL-encoded data parsing
- **Logging**: Custom request/response logging middleware for API endpoints

### Data Storage Solutions
- **Database**: PostgreSQL as the primary database
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Connection**: Neon Database serverless driver (@neondatabase/serverless) for cloud database connectivity
- **Migrations**: Drizzle Kit for database schema migrations and management
- **Fallback Storage**: In-memory storage implementation for development/testing scenarios

### Authentication and Authorization
- **User Management**: Basic user system with username/password authentication
- **Session Storage**: PostgreSQL session store using connect-pg-simple for persistent sessions
- **Schema Validation**: Zod schemas for request/response validation and type safety

### Development and Build Tools
- **Build System**: Vite for frontend development and building, ESBuild for server bundling
- **Development Server**: Vite dev server with HMR (Hot Module Replacement) in middleware mode
- **Static Serving**: Express serves built frontend assets in production
- **Error Overlay**: Runtime error modal for development debugging
- **TypeScript**: Strict TypeScript configuration with path mapping for clean imports

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL database service
- **Connection Management**: Environment-based DATABASE_URL configuration

### UI and Component Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled React components including dialogs, dropdowns, forms, and navigation
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Carousel/slider components for interactive content

### Development Tools
- **Replit Integration**: Vite plugin for Replit-specific development features and cartographer integration
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer plugins

### Utility Libraries
- **date-fns**: Date manipulation and formatting library
- **clsx & tailwind-merge**: Utility functions for conditional CSS class names
- **class-variance-authority**: Type-safe variant API for component styling
- **cmdk**: Command palette component for keyboard-driven interfaces