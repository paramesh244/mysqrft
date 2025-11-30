# CityHomes - Premium Property Marketplace

A modern, high-end React + TypeScript frontend for a property marketplace featuring glassmorphism design, subtle 3D elements, and polished micro-interactions.

![CityHomes](https://img.shields.io/badge/React-18+-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-4+-06B6D4) ![Vite](https://img.shields.io/badge/Vite-7+-646CFF)

## 🌟 Features

### Design & UX
- **Glassmorphism UI**: Frosted glass panels with soft blur and layered shadows
- **3D Hero Scene**: Low-poly procedural city built with React Three Fiber
- **3D Card Tilt**: Subtle 3D tilt effect on listing cards using Framer Motion
- **Micro-interactions**: Smooth animations and transitions throughout
- **Responsive Design**: Mobile-first approach with graceful degradation
- **Accessibility**: Respects `prefers-reduced-motion` and keyboard navigation

### Tech Stack
- **React 18** with TypeScript for type safety
- **Vite** for lightning-fast development
- **Tailwind CSS v4** with custom design system
- **Framer Motion** for animations
- **React Query** for data fetching & caching
- **React Router v6** for navigation
- **React Three Fiber** for 3D graphics
- **Leaflet** for interactive maps
- **Formik + Yup** for form validation

### Pages & Routes
- `/` - Home with 3D hero, search, and featured listings
- `/listings` - Browse properties with filters and map view
- `/listing/:id` - Detailed property view with gallery
- `/login` & `/signup` - Authentication pages
- `/profile` - User dashboard
- `/post` - Create/edit listings

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Navigate to project directory
cd CityHomes

# Install dependencies (already done)
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── api/                    # API service layer
│   ├── axios.ts           # Axios instance
│   ├── listings.ts        # Listings API
│   └── auth.ts            # Auth API
├── components/
│   ├── design-system/     # Reusable UI primitives
│   │   ├── Button.tsx
│   │   └── Input.tsx
│   ├── hero/
│   │   └── Hero3D.tsx     # 3D city scene
│   ├── listings/
│   │   └── ListingCard.tsx # Card with 3D tilt
│   ├── map/
│   │   └── MapView.tsx    # Leaflet map wrapper
│   ├── SearchBar.tsx
│   └── Shell.tsx          # Header + Footer layout
├── pages/                 # Route components
│   ├── Home.tsx
│   ├── Listings.tsx
│   ├── ListingDetail.tsx
│   ├── Login.tsx
│   ├── Signup.tsx
│   ├── Profile.tsx
│   └── PostListing.tsx
├── styles/
│   └── globals.css        # Tailwind + custom styles
├── utils/
│   └── ScrollToTop.tsx
├── App.tsx
└── main.tsx
```

## 🎨 Design System

### Colors
- **Brand Primary**: `#3b82f6` (Bright Blue)
- **Brand Secondary**: `#6366f1` (Indigo)
- **Brand Accent**: `#8b5cf6` (Violet)
- **Dark**: `#0f172a` (Slate 900)
- **Light**: `#f8fafc` (Slate 50)

### Typography
- **Sans**: Inter (body text)
- **Display**: Space Grotesk (headings)

### Custom Utilities
- `.glass` - Glassmorphism effect
- `.glass-panel` - Stronger glass effect
- `.text-gradient` - Gradient text
- `.preserve-3d` - 3D transform support
- `.perspective-1000` - Perspective for 3D

## 🔧 Configuration

### Environment Variables
Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_AUTH_MODE=manual
VITE_MAP_PROVIDER=leaflet
VITE_UI_3D=true
```

### Feature Flags
- `VITE_UI_3D`: Enable/disable 3D elements for performance

## 🧪 Testing (Planned)

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e
```

## 📦 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Upload dist/ folder to Netlify
```

## 🎯 Performance Considerations

- 3D assets are lazy-loaded with React Suspense
- Images use lazy loading with LQIP placeholders
- Code splitting for heavy components
- Respects `prefers-reduced-motion`
- Optimized bundle size with tree-shaking

## 🔐 Security

- HttpOnly cookies for tokens (when backend supports)
- XSS protection via React's built-in escaping
- CSRF tokens for mutations
- Secure form validation with Yup

## 📝 API Contract (Mock)

The app currently uses mock data. To connect to a real backend:

1. Update `src/api/axios.ts` with your API base URL
2. Implement actual API calls in `src/api/listings.ts` and `src/api/auth.ts`
3. Remove mock `setTimeout` wrappers

Expected endpoints:
- `GET /listings?type=sale&minPrice=...`
- `GET /listings/:id`
- `POST /auth/login`
- `POST /auth/signup`
- `POST /inquiries`
- `POST /favorites`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- Design inspiration from modern real estate platforms
- 3D city scene inspired by low-poly art
- Glassmorphism trend from iOS and modern web design

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
