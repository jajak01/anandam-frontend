# Anandamid E-Commerce Frontend

A beautiful glassmorphism e-commerce frontend built with React + Vite, Tailwind CSS, and shadcn/ui.

## Features

- 🛍️ **Product Browsing** - Browse products with filtering and sorting
- 🔍 **Advanced Search** - Search products by name or description
- 📁 **Category Navigation** - Filter products by categories
- 🛒 **Shopping Cart** - Add, remove, and manage cart items
- 🎨 **Glassmorphism Design** - Modern, sleek frosted glass UI
- 📱 **Responsive Design** - Works on all screen sizes
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: Zustand
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Authentication**: JWT

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:5173
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

Make sure your backend is running on port 3000.

## Features in Detail

### Product Features
- Browse all active products
- Filter by category
- Search products by name or description
- Sort by price (low to high, high to low)
- Filter by price range
- View product details with images
- Add to cart functionality

### Shopping Cart
- View cart contents
- Adjust quantities
- Remove items
- Cart persists across sessions
- Calculate totals

### Authentication
- Login with admin credentials
- JWT-based authentication
- Protected routes
- Session management

## Default Admin Credentials

- Username: `admin`
- Password: `4nandam1D!`

## API Integration

This frontend connects to the anandamid-backend API:

- **Base URL**: `http://localhost:3000/api/v1`
- **Products**: `/products`
- **Categories**: `/categories`
- **Authentication**: `/auth/login`

## Development

### Available Scripts

```bash
npm run dev     # Start development server
npm run build   # Build for production
npm run preview # Preview production build
npm run lint    # Run ESLint
```

### Project Structure

```
anandamid-frontend/
├── src/
│   ├── components/
│   │   ├── ui/          # shadcn/ui components
│   │   ├── product/     # Product components
│   │   ├── cart/        # Cart components
│   │   ├── category/    # Category components
│   │   └── auth/        # Authentication components
│   ├── pages/           # Page components
│   ├── contexts/        # React contexts
│   ├── stores/          # Zustand stores
│   ├── lib/             # Utilities and API client
│   └── types/           # TypeScript types
├── public/              # Static assets
└── index.html           # HTML template
```

## Design Features

### Glassmorphism Theme
- Frosted glass cards with backdrop blur
- Translucent backgrounds with subtle borders
- Gradient backgrounds with animated orbs
- Smooth hover effects
- Modern typography

### Color Palette
- Dark theme with deep blue/purple gradients
- Primary color: Indigo (rgba(99, 102, 241, 0.8))
- Secondary color: Pink (rgba(236, 72, 153, 0.8))
- White text with opacity variations

### Animations
- Smooth transitions on all interactions
- Hover lift effects
- Fade-in animations
- Floating background orbs

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Credits

Built with ❤️ using React, Vite, Tailwind CSS, and shadcn/ui
