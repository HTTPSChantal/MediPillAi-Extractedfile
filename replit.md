# Overview

MedPill is a modern medical reminder and pill tracking application built as a full-stack web application. The project helps users manage their medications, track dosages, and never miss a pill. It features a multi-step onboarding process for user registration, comprehensive medical profile management, and an interactive dashboard for medication tracking with calendar-based visualization.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui components for consistent design
- **Styling**: Tailwind CSS with custom medical-themed color variables and gradients
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Build Tool**: Vite with TypeScript support and custom path aliases

## Backend Architecture  
- **Server Framework**: Express.js with TypeScript
- **Development Setup**: Custom Vite integration for development mode with HMR support
- **API Design**: RESTful API endpoints with consistent error handling middleware
- **Request Handling**: JSON body parsing and URL encoding support
- **Logging**: Custom request/response logging with duration tracking

## Authentication & Session Management
- **Session Storage**: In-memory session management (development/demo setup)
- **Password Handling**: Plain text storage (development only - not production ready)
- **User Registration**: Multi-step onboarding flow with profile completion
- **Route Protection**: Session-based authentication checking

## Data Storage Solutions
- **Development Storage**: In-memory storage using Map data structures
- **Database Schema**: Drizzle ORM with PostgreSQL schema definitions
- **Database Provider**: Configured for Neon Database (@neondatabase/serverless)
- **Migrations**: Drizzle Kit for database migrations and schema management
- **Data Models**: User profiles, medication logs with TypeScript type safety

## Core Features & Components
- **Multi-step Onboarding**: Account setup, user type selection, profile creation, medical details, welcome screen
- **Medical Profile Management**: Personal information, allergies, medical conditions, file uploads
- **Medication Tracking**: Daily logging with calendar grid visualization
- **AI Pill Scanner**: Advanced pill identification using OCR text recognition and image classification
- **Scan History Management**: Complete record of all pill scans with medication details and confidence scores
- **Interactive Dashboard**: Reminder widgets, functional pill scanner, medication tracking calendar
- **Profile Settings**: User profile viewing and logout functionality

## Design System
- **Component Library**: Custom UI components built on Radix UI primitives
- **Theming**: CSS custom properties with medical-specific color palette
- **Typography**: Inter font family with Dancing Script for decorative elements
- **Gradients**: Coral to peach medical-themed gradients throughout the interface
- **Responsive Design**: Mobile-first approach with Tailwind responsive utilities

## Form Handling & Validation
- **Schema Validation**: Zod schemas for runtime type checking and validation
- **Form Management**: React Hook Form for performant form handling
- **Multi-step Forms**: Sequential form flow with state persistence between steps
- **Input Components**: Custom styled inputs with icon integration and focus states

## Development Experience
- **TypeScript**: Strict type checking across client, server, and shared code
- **Path Mapping**: Custom import aliases for clean code organization
- **Development Tools**: Replit integration with runtime error modal and cartographer plugin
- **Code Organization**: Shared schema and types between frontend and backend

# External Dependencies

## Database & ORM
- **Neon Database**: Serverless PostgreSQL database provider
- **Drizzle ORM**: Type-safe database ORM with migration support
- **Connection Management**: Environment-based database URL configuration

## UI & Component Libraries
- **Radix UI**: Unstyled, accessible UI primitives for building design systems
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Lucide React**: Icon library for consistent iconography
- **React Hook Form**: Performant forms with easy validation
- **Zod**: TypeScript-first schema validation library

## State Management & API
- **TanStack Query**: Server state management with caching, synchronization, and error handling
- **React Router**: Wouter for lightweight client-side routing

## Development Tools
- **Vite**: Fast build tool with HMR and TypeScript support
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer
- **Replit Integrations**: Development environment specific tooling and error handling

## Fonts & Assets
- **Google Fonts**: Inter, Dancing Script, and Segoe UI font families
- **File Upload Handling**: Client-side file selection with drag-and-drop support