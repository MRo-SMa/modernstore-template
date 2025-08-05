# ModernStore - Premium E-commerce Template

A complete, customizable e-commerce website template built with modern web technologies. Perfect for creating professional online stores with full theme customization capabilities.

## 🚀 Key Features

### 🎨 **Theme Customization System**
- **Color Schemes**: Choose from Blue, Purple, or Emerald themes
- **Typography**: Switch between Inter, Serif, or Monospace fonts  
- **Layouts**: Toggle between Compact and Spacious designs
- **Real-time Preview**: See changes instantly as you customize

### 📱 **Responsive Design**
- Mobile-first approach ensures perfect display on all devices
- Optimized for phones, tablets, and desktop screens
- Touch-friendly interface with smooth animations

### 🛒 **Complete E-commerce Functionality**
- Product catalog with categories and search
- Shopping cart with quantity management
- Checkout flow with customer information
- Order management system
- Admin panel for product management

### ⚡ **Modern Tech Stack**
- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Node.js + Express
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Tailwind CSS + Radix UI
- **Payments**: Stripe integration ready

## 🛠️ Quick Start

### Prerequisites
- Node.js 18+ installed
- PostgreSQL database (or use in-memory storage for development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd modernstore-template
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Add your database URL and Stripe keys
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Visit your store**
   Open [http://localhost:5000](http://localhost:5000)

## 📋 Configuration

### Theme Customization
Access the theme settings through the settings icon in the navigation. Customers can:
- Choose from 3 color schemes
- Select preferred typography
- Switch between layout densities
- Preview changes in real-time

### Admin Panel
Access the admin panel at `/admin` to:
- Add/edit/delete products
- Manage product categories
- View and process orders
- Monitor sales and inventory

### Payment Setup
1. Create a Stripe account at [stripe.com](https://stripe.com)
2. Get your API keys from the Stripe dashboard
3. Add them to your environment variables:
   ```
   STRIPE_SECRET_KEY=sk_...
   VITE_STRIPE_PUBLIC_KEY=pk_...
   ```

## 🎯 Perfect For

- **Agencies**: Resell to clients as a premium template
- **Freelancers**: Quick start for e-commerce projects  
- **Small Businesses**: Professional online store solution
- **Developers**: Modern codebase to build upon

## 📂 Project Structure

```
├── client/               # React frontend
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Route components
│   │   ├── contexts/     # React contexts (cart, theme)
│   │   └── lib/          # Utilities and API client
├── server/               # Express backend
│   ├── routes.ts         # API endpoints
│   ├── storage.ts        # Database operations
│   └── index.ts          # Server entry point
├── shared/               # Shared TypeScript types
└── components.json       # shadcn/ui configuration
```

## 🔧 Customization Guide

### Adding New Themes
1. Add color values to `client/src/index.css`
2. Update the theme context in `client/src/contexts/ThemeContext.tsx`
3. Add theme option to the settings panel

### Adding New Products
Use the admin panel or directly add to the database:
```typescript
await storage.createProduct({
  name: "Product Name",
  description: "Product description",
  price: 29.99,
  categoryId: "category-id",
  imageUrl: "/path/to/image.jpg"
});
```

### Extending the API
Add new endpoints in `server/routes.ts`:
```typescript
app.get('/api/custom-endpoint', (req, res) => {
  // Your custom logic
});
```

## 📈 Performance Features

- **Code Splitting**: Automatic route-based code splitting
- **Image Optimization**: Responsive images with lazy loading
- **Caching**: Smart API response caching with TanStack Query
- **Bundle Optimization**: Optimized production builds with Vite

## 🔒 Security Features

- **Input Validation**: Zod schema validation on all inputs
- **SQL Injection Protection**: Parameterized queries with Drizzle ORM
- **CORS Configuration**: Secure cross-origin resource sharing
- **Rate Limiting**: API rate limiting (easily configurable)

## 📜 License

MIT License - Perfect for commercial use and resale.

## 🤝 Support

- **Documentation**: Comprehensive inline code comments
- **Type Safety**: Full TypeScript coverage
- **Best Practices**: Follows React and Node.js conventions
- **Scalable Architecture**: Built for growth and maintenance

---

**Ready to launch your e-commerce business?** This template provides everything you need to create a professional online store with the flexibility to match any brand.