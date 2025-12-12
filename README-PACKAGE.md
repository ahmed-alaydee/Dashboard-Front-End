# AdminPro - Complete Documentation

**Version:** 1.0.0
**Author:** Your Company
**License:** Regular License / Extended License

---

## Table of Contents

1. [Introduction](#introduction)
2. [Installation](#installation)
3. [Project Structure](#project-structure)
4. [Running the Application](#running-the-application)
5. [Building for Production](#building-for-production)
6. [Customization](#customization)
7. [Theme Configuration](#theme-configuration)
8. [Internationalization](#internationalization)
9. [Mock API & Data](#mock-api--data)
10. [Components Reference](#components-reference)
11. [Deployment](#deployment)
12. [Browser Support](#browser-support)
13. [Credits & Licenses](#credits--licenses)
14. [Support](#support)

---

## Introduction

AdminPro is a premium, production-ready React admin dashboard template designed for modern web applications. Built with the latest technologies including React 18, TypeScript, TailwindCSS, and Vite, it provides a solid foundation for building admin panels, dashboards, and data-intensive applications.

### Key Features

- **Modern Stack:** React 18, TypeScript, Vite, TailwindCSS
- **Responsive Design:** Fully responsive across all devices (mobile, tablet, desktop)
- **Theme System:** Light/Dark mode with persistent storage
- **RTL Support:** Built-in right-to-left support with Arabic translations
- **Multiple Pages:** Dashboard, Analytics, Properties, Users, Projects, Calendar, Inbox, Forms, Settings
- **Rich Components:** Charts, tables, forms, modals, cards, and more
- **Mock API:** Client-side mock API with demo data for easy testing
- **Clean Code:** Well-organized, commented, and maintainable codebase
- **TypeScript:** Full TypeScript support for type safety
- **Performance:** Optimized bundle size with code splitting
- **Accessibility:** ARIA labels and keyboard navigation support

---

## Installation

### Prerequisites

- **Node.js:** Version 16.0 or higher
- **npm:** Version 7.0 or higher (or yarn/pnpm)

### Steps

1. Extract the downloaded ZIP file to your desired location
2. Open terminal/command prompt in the project directory
3. Install dependencies:

```bash
npm install
```

This will install all required packages including:
- React & React DOM
- TypeScript
- Vite (build tool)
- TailwindCSS (styling)
- Recharts (charts)
- Lucide React (icons)
- And other necessary dependencies

---

## Project Structure

```
AdminPro/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images, logos, icons
│   ├── components/        # Reusable UI components
│   │   ├── Card.tsx
│   │   ├── KPICard.tsx
│   │   ├── Sidebar.tsx
│   │   └── Topbar.tsx
│   ├── data/              # Mock JSON data files
│   │   ├── properties.json
│   │   ├── users.json
│   │   ├── analytics.json
│   │   └── activities.json
│   ├── hooks/             # Custom React hooks
│   │   └── useTheme.tsx
│   ├── i18n/              # Internationalization
│   │   ├── translations.ts
│   │   └── useTranslation.tsx
│   ├── layouts/           # Layout components
│   │   └── MainLayout.tsx
│   ├── pages/             # Page components
│   │   ├── Dashboard.tsx
│   │   ├── Analytics.tsx
│   │   ├── Properties.tsx
│   │   ├── Users.tsx
│   │   ├── Projects.tsx
│   │   ├── Calendar.tsx
│   │   ├── Inbox.tsx
│   │   ├── Forms.tsx
│   │   └── Settings.tsx
│   ├── services/          # API services
│   │   └── mockApi.ts
│   ├── App.tsx            # Root component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
├── README.md
└── README-PACKAGE.md      # This file
```

---

## Running the Application

### Development Mode

Start the development server with hot reload:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

Changes to source files will automatically refresh the browser.

### Type Checking

Run TypeScript type checking:

```bash
npm run typecheck
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

---

## Building for Production

### Create Production Build

```bash
npm run build
```

This command:
1. Compiles TypeScript to JavaScript
2. Bundles all assets with Vite
3. Optimizes and minifies code
4. Outputs files to the `dist/` directory

### Preview Production Build

Test the production build locally:

```bash
npm run preview
```

This starts a local server serving the built files from `dist/`.

### Build Output

After running `npm run build`, you'll find:

```
dist/
├── assets/
│   ├── index-[hash].js     # Main JavaScript bundle
│   ├── index-[hash].css    # Main CSS bundle
│   └── [other assets]      # Images, fonts, etc.
└── index.html              # Entry HTML file
```

The `dist/` folder contains your complete static website ready for deployment.

---

## Customization

### Changing Colors

Colors are defined using CSS variables in `src/index.css`:

```css
:root {
  --color-primary: 59 130 246;        /* Blue-500 */
  --color-primary-hover: 37 99 235;   /* Blue-600 */
  --color-success: 34 197 94;         /* Green-500 */
  --color-warning: 251 191 36;        /* Yellow-400 */
  --color-danger: 239 68 68;          /* Red-500 */
}
```

To change the primary color:
1. Open `src/index.css`
2. Modify the RGB values in the CSS variables
3. Changes will apply throughout the application

### Updating Logo

1. Replace the logo component in `src/components/Sidebar.tsx`
2. Update the icon in the sidebar header
3. You can use an image file or SVG component

### Customizing Layout

The main layout is in `src/layouts/MainLayout.tsx`. You can modify:
- Sidebar width (currently 280px)
- Topbar height (currently 72px)
- Content padding
- Mobile breakpoints

### Adding New Pages

1. Create a new component in `src/pages/` (e.g., `NewPage.tsx`)
2. Add the route to `src/App.tsx`:

```typescript
// In App.tsx
import { NewPage } from './pages/NewPage';

// In renderPage function
case 'newpage':
  return <NewPage />;
```

3. Add menu item to `src/components/Sidebar.tsx`:

```typescript
{ id: 'newpage', label: 'New Page', icon: <YourIcon size={20} /> }
```

---

## Theme Configuration

### Light/Dark Mode

The theme system uses CSS variables and localStorage for persistence.

**Switching themes:**
- Click the sun/moon icon in the topbar
- Theme preference is saved automatically

**Programmatically:**

```typescript
import { useTheme } from './hooks/useTheme';

const { theme, toggleTheme, setTheme } = useTheme();

// Toggle
toggleTheme();

// Set specific theme
setTheme('dark');
```

### Theme Colors

Theme-specific colors are defined in `src/index.css`:

```css
[data-theme="dark"] {
  --bg-primary: 17 24 39;
  --bg-secondary: 31 41 55;
  --text-primary: 243 244 246;
}
```

---

## Internationalization

### Supported Languages

- English (en)
- Arabic (ar) with RTL support

### Adding Translations

1. Open `src/i18n/translations.ts`
2. Add your translations to the language objects:

```typescript
export const translations = {
  en: {
    common: {
      myNewKey: 'My New Text'
    }
  },
  ar: {
    common: {
      myNewKey: 'النص الجديد'
    }
  }
};
```

3. Use in components:

```typescript
import { useTranslation } from '../i18n/useTranslation';

const { t } = useTranslation();

// Usage
<h1>{t('common.myNewKey')}</h1>
```

### RTL Support

Toggle RTL mode using the language switcher in the topbar or:

```typescript
import { useTheme } from './hooks/useTheme';

const { direction, toggleDirection } = useTheme();
```

---

## Mock API & Data

### Overview

The template includes a client-side mock API (`src/services/mockApi.ts`) that simulates real API calls with realistic delays.

### Mock Data Files

Located in `src/data/`:
- `properties.json` - Real estate properties
- `users.json` - User accounts
- `analytics.json` - Analytics data
- `activities.json` - Recent activities

### Using Mock API

```typescript
import { mockApi } from '../services/mockApi';

// Fetch all properties
const { data, error } = await mockApi.properties.getAll();

// Fetch single property
const { data, error } = await mockApi.properties.getById('1');

// Search properties
const { data, error } = await mockApi.properties.search('villa');
```

### Replacing with Real API

To connect to a real backend API:

1. Create a new service file (e.g., `src/services/api.ts`)
2. Implement real API calls using `fetch` or `axios`:

```typescript
export const api = {
  properties: {
    getAll: async () => {
      const response = await fetch('https://your-api.com/properties');
      return await response.json();
    }
  }
};
```

3. Replace mock API imports with real API:

```typescript
// Change from:
import { mockApi } from '../services/mockApi';

// To:
import { api as mockApi } from '../services/api';
```

---

## Components Reference

### Card

Reusable card component with hover effects.

```typescript
import { Card } from '../components/Card';

<Card hoverable padding="md">
  <h2>Card Title</h2>
  <p>Card content...</p>
</Card>
```

**Props:**
- `children`: ReactNode - Card content
- `className`: string - Additional CSS classes
- `hoverable`: boolean - Enable hover animation
- `padding`: 'none' | 'sm' | 'md' | 'lg' - Padding size

### KPICard

Key Performance Indicator card with trend indicator.

```typescript
import { KPICard } from '../components/KPICard';
import { DollarSign } from 'lucide-react';

<KPICard
  title="Total Revenue"
  value="$825K"
  change={12.5}
  icon={<DollarSign size={24} />}
  color="blue"
/>
```

**Props:**
- `title`: string - Card title
- `value`: string | number - Main value to display
- `change`: number - Percentage change (positive or negative)
- `icon`: ReactNode - Icon component
- `color`: 'blue' | 'green' | 'purple' | 'orange' - Color theme

### Sidebar

Main navigation sidebar.

**Features:**
- Collapsible
- Active state indicator
- Mobile responsive
- Accessible

### Topbar

Top navigation bar with search, notifications, and user menu.

**Features:**
- Global search
- Theme toggle
- Language/RTL toggle
- Notification dropdown
- User menu

---

## Deployment

### Static Hosting (Recommended)

AdminPro is a static single-page application. Deploy the `dist/` folder to any static hosting service:

#### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts

#### Netlify

1. Drag and drop `dist/` folder to Netlify Dashboard
2. Or connect your Git repository

#### GitHub Pages

1. Build: `npm run build`
2. Push `dist/` folder to `gh-pages` branch

#### Traditional Web Hosting

1. Upload `dist/` folder contents via FTP/SFTP
2. Point your domain to the upload directory

### Server Configuration

For proper routing, configure your server to serve `index.html` for all routes:

**Nginx:**
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

**Apache (.htaccess):**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

---

## Browser Support

AdminPro supports all modern browsers:

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

**Not supported:**
- Internet Explorer 11 and below

---

## Credits & Licenses

### Libraries Used

All libraries are open-source and free to use:

- **React** - MIT License
- **TypeScript** - Apache 2.0 License
- **Vite** - MIT License
- **TailwindCSS** - MIT License
- **Recharts** - MIT License
- **Lucide React** - ISC License
- **date-fns** - MIT License
- **React Big Calendar** - MIT License

### Stock Images

Demo property images from Pexels (Free to use):
- https://pexels.com

### Icons

Icons from Lucide React (ISC License):
- https://lucide.dev

---

## Support

### Documentation

- Complete documentation: This file
- Quick start guide: README.md
- Inline code comments throughout the codebase

### Common Issues

**Build fails:**
- Ensure Node.js version 16+ is installed
- Delete `node_modules` and `package-lock.json`, then run `npm install` again

**Port already in use:**
- Change port in `vite.config.ts` or use `npm run dev -- --port 3000`

**Styles not updating:**
- Clear browser cache
- Check if Tailwind classes are correct
- Restart development server

### Getting Help

For technical support or questions:

1. Check this documentation thoroughly
2. Review the code comments in source files
3. Check browser console for errors
4. Contact support through your purchase platform

---

## Changelog

### Version 1.0.0 (Initial Release)

- Complete admin dashboard with 9 pages
- Light/Dark theme system
- RTL and internationalization support
- Responsive design for all devices
- Mock API with demo data
- Interactive charts and analytics
- Reusable component library
- Full TypeScript support
- Production-ready build system

---

## License Information

### Regular License

- Use in a single end product
- End product must not be sold
- End product can be free or commercial

### Extended License

- Use in a single end product
- End product can be sold to multiple customers
- Suitable for SaaS applications

---

**Thank you for purchasing AdminPro!**

We hope this template helps you build amazing applications. If you're satisfied with your purchase, please consider leaving a rating on the marketplace.

---

*Last updated: November 2024*
*Version: 1.0.0*
