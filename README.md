# Aero Consultancy - Real Estate Advisory Website

A modern, responsive single-page application (SPA) built for **Aero Consultancy**, a premier real estate advisory firm based in Bangalore, India. This website showcases services for residential, commercial, and industrial sectors, providing a seamless user experience for potential clients.

**[View Live Demo](#)**

## 🚀 Features

- **Modern UI/UX**: Clean, professional design tailored for the real estate industry.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop devices.
- **Single Page Application**: Smooth navigation using `react-router-dom` with lazy loading for performance.
- **SEO Optimized**: Includes meta tags, Open Graph tags, and semantic HTML for better search engine visibility.
- **Interactive Elements**:
  - Scroll animations.
  - Mobile-friendly navigation menu.
  - Contact forms and call-to-action buttons.
- **Performance**:
  - Lazy loading of route components (`Suspense`).
  - Scroll-to-top functionality on route change.

## 🛠️ Tech Stack

- **Frontend Framework**: React
- **Build Tool**: Vite
- **Styling**: Tailwind CSS (via CDN) & Custom CSS
- **Routing**: React Router v6

## 📂 Project Structure

```
src/
├── components/
│   ├── about/       # About page components
│   ├── common/      # Shared components (Navbar, Footer, ScrollToTop)
│   ├── contact/     # Contact page components
│   ├── home/        # Home page components
│   └── services/    # Services page components
├── hooks/           # Custom hooks (e.g., useScrollAnimation)
├── App.jsx          # Main application component with routing
├── index.css        # Global styles and Tailwind directives
└── main.jsx         # Entry point
```

## ⚡ Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd Real-Estate
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

### Building for Production

To create an optimized build for deployment:

1. **Build the application**

   ```bash
   npm run build
   ```

2. **Preview the production build locally**
   ```bash
   npm run preview
   ```

## 📞 Contact

**Aero Consultancy**
