# Studio LeFlow - Music Production Studio Website

## Overview

Studio LeFlow is a professional music production studio website based in Belgrade, Serbia. The application serves as a marketing and booking platform for music production services including recording, mixing/mastering, beat production, and video production. The site features a modern, dark-themed design inspired by premium creative industry platforms, with support for Serbian language and Cyrillic text. The application allows potential clients to view services, meet the team, understand studio policies, and submit contact requests for bookings.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**Routing**: Wouter - A lightweight client-side routing solution that provides navigation between Home, Team, Terms, and Contact pages without full page reloads.

**UI Component Library**: shadcn/ui with Radix UI primitives - A collection of unstyled, accessible components built on Radix UI, customized with Tailwind CSS. The "new-york" style variant is used throughout the application.

**Styling**: Tailwind CSS with a custom design system featuring:
- Dark-mode-first approach with light mode support
- Custom color palette using CSS custom properties for theming
- Typography system using Inter/Work Sans for body text and Montserrat for display text
- Responsive grid layouts with mobile-first breakpoints
- Custom spacing and border radius values for consistent visual rhythm

**State Management**: 
- TanStack Query (React Query) for server state management and API calls
- React Hook Form with Zod validation for form handling
- Local component state using React hooks

**Form Validation**: Zod schemas with react-hook-form integration, providing runtime type safety and validation with Serbian language error messages.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**API Design**: RESTful API with JSON payloads:
- `POST /api/contact` - Submit contact form data and send email notification to leflowbusiness@gmail.com
- `GET /api/contact` - Retrieve all contact submissions (admin functionality)

**Email Notifications**: Integrated with Resend service for automatic email notifications:
- When a contact form is submitted, an email is automatically sent to leflowbusiness@gmail.com
- Email includes all form details: name, email, phone, selected service, preferred date, and message
- Uses RESEND_API_KEY environment variable for authentication
- Email sent from: Studio LeFlow <onboarding@resend.dev>

**Development Mode**: Vite middleware integration for hot module replacement during development, with Express serving the built static files in production.

**Request Handling**: Custom logging middleware that tracks API request timing and response data for debugging purposes.

### Data Storage

**Current Implementation**: In-memory storage using a Map data structure (`MemStorage` class). Contact submissions are stored in memory with UUID generation for unique identifiers.

**Database Schema Design**: Drizzle ORM configuration is present for PostgreSQL with a defined schema for `contact_submissions` table including:
- id (UUID, auto-generated)
- name, email, phone (text fields)
- service (selected service type)
- preferredDate (optional scheduling field)
- message (client message)
- createdAt (timestamp)

**Migration Strategy**: The application is configured for Drizzle ORM with PostgreSQL via Neon Database serverless driver, though currently using in-memory storage. The schema and configuration are ready for database migration.

**Rationale**: The in-memory storage provides a simple starting point for development and testing. The database infrastructure is designed to be easily switched by replacing the `MemStorage` implementation with a database-backed version using the existing Drizzle schema.

### Authentication and Authorization

**Current State**: No authentication system implemented. The contact form submission is public, and the GET endpoint for retrieving submissions would require authentication in production.

**Future Considerations**: The application structure supports adding session-based authentication with express-session and connect-pg-simple (already in dependencies) for admin access to contact submissions.

### Build and Deployment

**Build Process**: 
- Frontend: Vite builds React application to `dist/public`
- Backend: esbuild bundles Express server to `dist/index.js`
- Both builds use ESM module format

**Environment Variables**: 
- `DATABASE_URL` - Configured but not currently used due to in-memory storage implementation
- `RESEND_API_KEY` - API key for Resend email service (sends notifications to leflowbusiness@gmail.com)
- `SESSION_SECRET` - Secret for session management

**Production Server**: Node.js serves the bundled Express application, which serves both API routes and static frontend files.

## External Dependencies

### Third-Party UI Libraries
- **Radix UI**: Complete set of accessible, unstyled UI primitives (accordions, dialogs, dropdowns, forms, etc.)
- **shadcn/ui**: Pre-built component library built on Radix UI with Tailwind styling
- **Lucide React**: Icon library for consistent iconography

### Form and Validation
- **React Hook Form**: Performant form state management with minimal re-renders
- **Zod**: TypeScript-first schema validation
- **@hookform/resolvers**: Integration layer between React Hook Form and Zod

### Data Fetching
- **TanStack Query**: Server state management, caching, and synchronization

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant API for component styling
- **clsx & tailwind-merge**: Utility for conditional className management

### Database (Configured, Not Active)
- **Drizzle ORM**: Type-safe ORM with schema definition
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon Database
- **Drizzle Kit**: CLI tool for migrations and schema management

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety and developer experience
- **esbuild**: Fast JavaScript bundler for server code
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for Replit environment

### Routing
- **Wouter**: Minimalist client-side router (2KB alternative to React Router)

### Utilities
- **date-fns**: Date manipulation and formatting
- **nanoid**: Secure, URL-friendly unique ID generator
- **cmdk**: Command menu component

### Fonts
- **Google Fonts**: Inter, Work Sans, and Montserrat families with Cyrillic support loaded via CDN

### Asset Management
- Static images stored in `attached_assets/generated_images/` directory
- Images showcase actual studio equipment (home studio setup):
  - Warm Audio WA-47 large diaphragm condenser microphone (hero image)
  - Yamaha HS8 studio monitor speakers
  - Universal Audio Apollo Twin X audio interface
  - Synthesizer keyboard with MIDI controls
- All images are professional close-up product photography with dark/purple aesthetic matching the site design

## Application Pages

### Home Page (`/`)
- Hero section with studio branding and call-to-action
- Services overview (Recording, Mix/Master, Instrumentals, Finished Songs)
- Equipment showcase highlighting professional gear
- Contact call-to-action section

### Team Page (`/tim`)
- Professional team member profiles with real Instagram profile photos
- Four team members with professional photography:
  - **Aleksa Čomor (LeFlow)** - CEO & Founder, Producer, Lyricist, Video Editor
    - Profile photo: attached_assets/image_1762303735569.png
    - Instagram: @proddiflow (https://www.instagram.com/proddiflow/)
  - **Matija Kalajdžić (Kule)** - Management & Marketing, Video Production, Finance Administrator, Co-Producer
    - Profile photo: attached_assets/image_1762303820348.png
    - Instagram: @Kulejee (https://www.instagram.com/Kulejee)
  - **Mihailo Vidić (Dicvi)** - Co-Producer, Lyricist
    - Profile photo: attached_assets/image_1762303783224.png
    - Instagram: @mihailo.vidic (https://www.instagram.com/mihailo.vidic)
  - **Aleksandar Ćulibrk (Culi)** - Lyricist
    - Profile photo: attached_assets/image_1762303853641.png
    - Instagram: @aleksandarr.c (https://www.instagram.com/aleksandarr.c)
- Avatar components with real profile images and fallback initials
- Featured CEO card with full-width display on desktop
- Responsive card grid layout (2 columns desktop, 1 column mobile)
- Call-to-action section highlighting studio values
- All Instagram links open in new tabs with security attributes (target="_blank", rel="noopener noreferrer")

### Terms Page (`/uslovi`)
- Comprehensive terms and conditions in Serbian
- Non-refundable advance payment policy
- Cancellation and rescheduling policies
- Equipment usage guidelines
- Professional conduct expectations

### Contact Page (`/kontakt`)
- Multi-step booking form with service selection
- Form fields: name, email, phone, service type, preferred date, message
- Automated email notifications via Resend to leflowbusiness@gmail.com
- Form validation with Serbian error messages
- Success confirmation with submission details