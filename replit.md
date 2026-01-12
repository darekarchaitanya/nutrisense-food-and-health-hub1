# Nutrisense - Nutrition Analysis Application

## Overview

Nutrisense is a mobile-first nutrition analysis application that uses AI to analyze food images and provide detailed nutritional information. The app allows users to upload photos of their meals, get AI-powered analysis with nutritional breakdowns, chat with a nutrition AI assistant, and track their daily nutrition progress.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **UI Framework**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Mobile-First Design**: Responsive design optimized for mobile devices

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **API Style**: REST API with JSON responses
- **File Processing**: Multer for handling image uploads
- **Session Management**: Express sessions with PostgreSQL storage
- **Development Server**: Vite for hot module replacement and development

### Database Architecture
- **Primary Database**: PostgreSQL (configured via Drizzle)
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: Relational schema with tables for meals, food items, chat messages, and nutrition goals
- **Fallback**: In-memory storage implementation for development

## Key Components

### Food Analysis System
- **AI Integration**: Google Gemini AI for food image analysis
- **Nutritionix API**: Alternative nutrition data source
- **Image Processing**: Multer-based file upload with validation
- **Analysis Results**: Structured food item identification with nutritional values

### Chat System
- **AI Assistant**: Nutrition-focused chatbot using Gemini AI
- **Conversation History**: Persistent chat message storage
- **Quick Questions**: Pre-defined nutrition queries

### Nutrition Tracking
- **Daily Progress**: Real-time nutrition goal tracking
- **Meal History**: Chronological meal logging with analysis
- **Goal Management**: Customizable daily nutrition targets

### Mobile Interface
- **Bottom Navigation**: Five-tab navigation (Home, Search, Scan, Stats, Profile)
- **Progressive Web App**: Mobile-optimized experience
- **Camera Integration**: Direct photo capture and upload

## Data Flow

1. **Image Upload**: User captures/selects food image → Multer processes upload → File stored locally
2. **AI Analysis**: Image sent to Gemini AI → Structured nutrition data returned → Stored in database
3. **Data Persistence**: Meal and food item records created → Daily nutrition summary updated
4. **User Interface**: Analysis results displayed → Progress cards updated → History populated
5. **Chat Integration**: User questions sent to AI → Contextual nutrition advice returned

## External Dependencies

### AI Services
- **Google Gemini AI**: Primary food analysis and chat functionality
- **Nutritionix API**: Backup nutrition data source (configured but not actively used)

### Database
- **Neon Database**: PostgreSQL hosting (via @neondatabase/serverless)
- **Connection Pooling**: Built-in connection management

### UI Components
- **Radix UI**: Accessible component primitives
- **Lucide React**: Icon library
- **Date-fns**: Date manipulation utilities

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety across the stack
- **ESBuild**: Production bundling
- **Replit Integration**: Development environment optimization

## Deployment Strategy

### Development Environment
- **Local Development**: `npm run dev` starts both frontend and backend
- **Hot Reload**: Vite HMR for frontend, tsx watch for backend
- **Database**: Local PostgreSQL or Neon cloud database

### Production Build
- **Frontend**: Vite builds static assets to `dist/public`
- **Backend**: ESBuild bundles server code to `dist/index.js`
- **Static Serving**: Express serves built frontend in production

### Environment Variables
- **Required**: `DATABASE_URL`, `GEMINI_API_KEY` (or `GOOGLE_AI_API_KEY`)
- **Optional**: `NUTRITIONIX_APP_ID`, `NUTRITIONIX_API_KEY`

### Architecture Decisions

**Monorepo Structure**: Single repository with shared types and schemas for better code organization and type safety.

**Mobile-First Design**: Tailored for mobile users with touch-friendly interfaces and responsive layouts.

**AI-Powered Analysis**: Leverages Gemini AI for accurate food identification and nutritional analysis, providing more value than manual input.

**Dual Storage Strategy**: Database-first with in-memory fallback ensures development flexibility while maintaining production reliability.

**Session-Based State**: Uses Express sessions for user identification, avoiding complex authentication while maintaining user data separation.