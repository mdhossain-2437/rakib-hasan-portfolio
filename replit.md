# replit.md

## Overview

This is a dark-themed personal portfolio website for Rakib Hasan, a Bangladeshi student featuring a modern, interactive design with neon aesthetics. The site showcases academic achievements, projects, skills, and testimonials through an immersive web experience built with React, TypeScript, and modern web technologies.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component development
- **Styling**: Tailwind CSS with custom dark theme and neon color palette (purple, pink, teal gradients)
- **UI Components**: Radix UI primitives with shadcn/ui component library for accessible, customizable components
- **Animations**: Framer Motion for smooth page transitions, scroll animations, and interactive effects
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching

### Backend Architecture
- **Server**: Express.js with TypeScript for REST API endpoints
- **Build System**: Vite for fast development and optimized production builds
- **Development**: Hot module replacement and error overlay for improved developer experience

### Design System
- **Typography**: Multiple font families including Inter, Fira Code, and Kalpurush (Bengali support)
- **Color Scheme**: Dark theme with CSS custom properties for dynamic theming
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Accessibility**: Radix UI components ensure ARIA compliance and keyboard navigation

### Interactive Features
- **Cursor Effects**: Custom animated cursor trail following mouse movement
- **Parallax Elements**: 3D floating geometric shapes with mouse-responsive movement
- **Particle System**: Animated background particles using particles.js
- **Typing Animation**: Custom hook for animated text effects
- **Scroll Animations**: Intersection Observer API for reveal-on-scroll effects

### Component Architecture
- **Modular Sections**: Hero, About, Skills, Projects, Achievements, Bangladesh Showcase, Testimonials, Blog, Contact
- **Reusable UI**: Button, Card, Input, Dialog, Toast, and form components
- **Custom Hooks**: Typing animation, scroll animations, parallax effects, and mobile detection
- **Bilingual Support**: English/Bengali toggle functionality

## External Dependencies

### Database & ORM
- **Drizzle ORM**: Type-safe SQL query builder and schema management
- **PostgreSQL**: Primary database with Neon serverless hosting support
- **Schema**: User authentication system with username/password

### UI & Animation Libraries
- **Radix UI**: Comprehensive primitive component library for accessibility
- **Framer Motion**: Animation library for complex motion graphics and transitions
- **Particles.js**: Lightweight particle system for background effects
- **Embla Carousel**: Touch-friendly carousel component

### Development Tools
- **Vite**: Modern build tool with fast HMR and optimized bundling
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment plugins and error handling

### Fonts & Assets
- **Google Fonts**: Inter (primary), Fira Code (monospace), Kalpurush (Bengali)
- **Unsplash**: External image hosting for portfolio photos and backgrounds
- **Lucide React**: Icon library for consistent UI iconography

### Form & Validation
- **React Hook Form**: Efficient form state management with minimal re-renders
- **Zod**: TypeScript-first schema validation for forms and API data
- **Hookform Resolvers**: Integration between React Hook Form and Zod validation

The architecture prioritizes performance, accessibility, and visual appeal while maintaining clean separation of concerns and type safety throughout the application.