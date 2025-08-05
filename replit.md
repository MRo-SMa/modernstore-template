# Overview

ModernStore is a full-stack e-commerce application built as a premium template for online stores designed for resale to potential customers. The application features a React frontend with TypeScript, an Express.js backend, and in-memory storage for rapid development and testing. It includes essential e-commerce functionality such as product catalog management, shopping cart operations, order processing, administrative controls, and most importantly - customizable design themes that allow potential customers to personalize the appearance.

## Key Features for Resale Template
- **Theme Customization System**: Customers can change color schemes (default blue, purple, emerald), fonts (Inter, serif, monospace), and layouts (compact, spacious)
- **Responsive Design**: Works seamlessly across desktop, tablet, and mobile devices
- **Professional Admin Panel**: Complete product and order management system
- **Ready-to-Deploy**: Built with production-ready architecture and best practices

# User Preferences

Preferred communication style: Simple, everyday language.

# Version Control
- Project ready for GitHub integration
- .gitignore file configured for Node.js/React projects
- README.md created with comprehensive template documentation
- Repository structure optimized for resale as premium template

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Context API for cart and theme management, TanStack Query for server state
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Styling**: Tailwind CSS with CSS variables for theming support
- **Payment Integration**: Stripe integration for payment processing

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **API Design**: RESTful API endpoints with JSON responses
- **Development**: Hot module replacement with Vite middleware in development
- **Build**: ESBuild for production bundling with external package handling

## Database Schema
- **Users**: Authentication and authorization with admin role support
- **Categories**: Product categorization system
- **Products**: Core product information with pricing, stock, and featured flags
- **Orders**: Order management with customer details and status tracking
- **Order Items**: Individual line items linking orders to products with quantities

## Authentication & Authorization
- Simple user system with username/email authentication
- Admin role-based access for administrative functions
- Session-based authentication (infrastructure prepared for connect-pg-simple)

## API Structure
- RESTful endpoints following conventional patterns:
  - `GET /api/categories` - Category listing
  - `GET /api/products` - Product catalog with filtering
  - `POST /api/orders` - Order creation
  - Admin endpoints for product and category management

# External Dependencies

## Database
- **Neon Database**: Serverless PostgreSQL hosting (@neondatabase/serverless)
- **Drizzle Kit**: Database migrations and schema management

## UI & Styling
- **Radix UI**: Accessible component primitives for complex interactions
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Lucide React**: Icon library for consistent iconography

## Payment Processing
- **Stripe**: Payment gateway integration with React Stripe.js components

## Development Tools
- **Vite**: Fast development server and build tool with React plugin
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Fast JavaScript bundler for production builds

## Utility Libraries
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling with validation
- **Zod**: Schema validation for API endpoints
- **date-fns**: Date manipulation and formatting
- **clsx & tailwind-merge**: Conditional CSS class handling