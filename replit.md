# Contact Manager CRM

## Overview

A simple CRM (Customer Relationship Management) application for managing contact information. The application allows users to store and organize details about people they meet, including names, emails, phone numbers, companies, and notes. Built with a modern stack featuring React, Express, and PostgreSQL, with a Linear/Notion-inspired design focused on productivity and data accessibility.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript
- **Build Tool**: Vite with hot module replacement
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation via @hookform/resolvers

**UI Component System**: Shadcn/ui with Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens
- **Theme System**: Light/dark mode support with CSS variables
- **Design Philosophy**: Linear-inspired productivity design with Notion's data organization principles
- **Typography**: Inter font family from Google Fonts

**View Modes**: Dual display options
- Card View: Responsive grid layout for visual browsing
- Table View: Dense, scannable table format for quick data access

### Backend Architecture

**Server Framework**: Express.js with TypeScript
- **Runtime**: Node.js with ES modules
- **Build Process**: esbuild for production bundling
- **Development**: tsx for TypeScript execution in development

**API Design**: RESTful API structure
- GET /api/contacts - Retrieve all contacts
- GET /api/contacts/:id - Retrieve single contact
- POST /api/contacts - Create new contact
- PATCH /api/contacts/:id - Update existing contact
- DELETE /api/contacts/:id - Delete contact

**Data Validation**: Zod schemas shared between client and server
- Centralized validation logic in shared/schema.ts
- Type-safe data handling with TypeScript inference
- Client-side and server-side validation consistency

### Data Storage

**Database**: PostgreSQL via Neon serverless driver (@neondatabase/serverless)

**ORM**: Drizzle ORM
- Schema definition in shared/schema.ts
- Type-safe database operations
- Schema validation with drizzle-zod integration
- Migration management via drizzle-kit

**Schema Design**: Single contacts table with fields:
- id (UUID, primary key, auto-generated)
- name (text, required)
- email (text, optional, validated)
- phone (text, optional)
- company (text, optional)
- notes (text, optional)

**Fallback Storage**: In-memory storage implementation (MemStorage class)
- Used when database is not configured
- Implements same IStorage interface for consistency
- Allows development without database setup

### Authentication and Authorization

Currently not implemented - the application is designed as a single-user system without authentication. All contacts are accessible to anyone with access to the application.

### Design System

**Color Theming**: CSS custom properties for theme variables
- Neutral base color scheme
- Separate color tokens for light and dark modes
- Semantic color naming (primary, secondary, destructive, muted, accent)
- Border and elevation system for visual hierarchy

**Spacing System**: Tailwind spacing units (2, 4, 6, 8)
- Consistent component padding and margins
- Responsive grid gaps
- Form field spacing

**Interactive States**:
- hover-elevate: Subtle background overlay on hover
- active-elevate-2: Stronger overlay for active state
- Focus rings for accessibility

## External Dependencies

### Core Framework Dependencies
- **React**: UI library (react, react-dom)
- **Express**: Backend server framework
- **Vite**: Frontend build tool and dev server
- **TypeScript**: Type system for JavaScript

### Database and ORM
- **@neondatabase/serverless**: PostgreSQL connection driver for Neon
- **drizzle-orm**: TypeScript ORM for SQL databases
- **drizzle-kit**: Schema migration and management tool
- **drizzle-zod**: Integration between Drizzle and Zod for schema validation

### UI Component Libraries
- **@radix-ui/***: Headless UI component primitives (25+ components including dialog, dropdown, select, toast, etc.)
- **@shadcn/ui**: Pre-built component implementations using Radix UI
- **class-variance-authority**: Utility for managing component variants
- **clsx & tailwind-merge**: CSS class name utilities
- **cmdk**: Command palette component
- **embla-carousel-react**: Carousel component
- **lucide-react**: Icon library

### State Management and Data Fetching
- **@tanstack/react-query**: Server state management and caching

### Form Management
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Validation resolver for react-hook-form
- **zod**: Schema validation library

### Routing
- **wouter**: Lightweight client-side routing

### Utilities
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation

### Development Tools
- **@replit/vite-plugin-runtime-error-modal**: Runtime error overlay for Replit
- **@replit/vite-plugin-cartographer**: Replit integration plugin
- **@replit/vite-plugin-dev-banner**: Development environment banner

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing tool
- **Autoprefixer**: CSS vendor prefixing

### Fonts
- **Google Fonts (Inter)**: Primary typeface loaded via CDN