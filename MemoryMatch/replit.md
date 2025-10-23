# Memory Card Game

## Overview

This is a React-based memory card matching game built with a modern full-stack architecture. The application features a clean, responsive interface where players select difficulty levels and match pairs of cards by flipping them over. The game includes timer functionality, move counting, scoring system, and a celebration modal upon completion.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React hooks (useState, useEffect) for local component state
- **Data Fetching**: TanStack Query (React Query) for server state management and caching
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible components
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Architecture Pattern**: RESTful API design with modular route structure
- **Development**: Hot module replacement via Vite middleware integration
- **Error Handling**: Centralized error handling middleware
- **Logging**: Custom request/response logging with performance metrics

### Data Storage Solutions
- **Development**: In-memory storage using Map data structures for rapid prototyping
- **Production Ready**: Drizzle ORM configured for PostgreSQL with Neon Database serverless
- **Schema**: Type-safe database schemas with Zod validation
- **Migrations**: Drizzle Kit for database migrations and schema management

### Game Logic Architecture
- **Component Structure**: Modular React components (Card, DifficultySelector, GameStats, SuccessModal)
- **State Management**: Custom hooks for game timer and mobile detection
- **Game Flow**: Three-state system (selecting → playing → completed)
- **Card Management**: Randomized card generation with pair matching logic
- **Scoring System**: Performance-based scoring considering moves, time, and difficulty

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **User Schema**: Basic user model with username/password authentication
- **Security**: Prepared for secure credential handling and session persistence

### Development Experience
- **Type Safety**: Comprehensive TypeScript configuration across client, server, and shared code
- **Code Quality**: ESLint and Prettier integration via Vite plugins
- **Development Tools**: Replit-specific development enhancements and error overlays
- **Path Aliases**: Organized import structure with @ and @shared path mappings

## External Dependencies

### UI and Styling
- **Radix UI**: Comprehensive accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Consistent icon library
- **Class Variance Authority**: Type-safe component variant management

### Development and Build
- **Vite**: Modern build tool with HMR and optimized bundling
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast production builds for server-side code

### Backend Services
- **Neon Database**: Serverless PostgreSQL database
- **Drizzle ORM**: Type-safe database toolkit with migrations
- **Express Session**: Session management with PostgreSQL backing

### Game Assets
- **Unsplash**: External image service for card images via CDN
- **Web Fonts**: Google Fonts integration for typography

### Utility Libraries
- **Date-fns**: Date manipulation and formatting
- **Nanoid**: Unique ID generation
- **Zod**: Runtime type validation and schema definition
- **React Hook Form**: Form handling with validation