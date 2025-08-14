# OpenConsole Dashboard

A modern dashboard application built with Astro, React, Tailwind CSS, and Shadcn UI components.

## 🚀 Tech Stack

- **[Astro](https://astro.build/)** - The web framework for content-driven websites
- **[React](https://reactjs.org/)** - A JavaScript library for building user interfaces
- **[Vite](https://vitejs.dev/)** - Next generation frontend build tool (integrated with Astro)
- **[Tailwind CSS](https://tailwindcss.com/)** - A utility-first CSS framework
- **[Shadcn UI](https://ui.shadcn.com/)** - Re-usable components built using Radix UI and Tailwind CSS

## 🛠️ Project Setup

This project includes:

- ✅ Astro with React integration
- ✅ Tailwind CSS v4 with Vite plugin
- ✅ Shadcn UI component library
- ✅ TypeScript support with path aliases (`@/` points to `src/`)
- ✅ Custom utility functions for class merging
- ✅ Example Button component with variants

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd openconsole-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:4321`

## 🗂️ Project Structure

```
/
├── public/              # Static files
├── src/
│   ├── components/      # React components
│   │   ├── ui/         # Shadcn UI components
│   │   │   └── button.tsx
│   │   ├── TestComponent.tsx
│   │   └── index.ts    # Component exports
│   ├── layouts/        # Astro layouts
│   │   └── Layout.astro
│   ├── lib/           # Utility functions
│   │   └── utils.ts   # Class merging utilities
│   ├── pages/         # Astro pages
│   │   └── index.astro
│   └── styles/        # Global styles
│       └── global.css # Tailwind imports and custom CSS
├── astro.config.mjs   # Astro configuration
├── tailwind.config.mjs # Tailwind configuration
├── tsconfig.json      # TypeScript configuration
└── package.json
```

## 🧩 Components

### Button Component

The project includes a fully featured Button component with multiple variants:

```tsx
import { Button } from '@/components/ui/button';

// Basic usage
<Button>Click me</Button>

// With variants
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>

// With sizes
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
```

## 🎨 Styling

- **Tailwind CSS v4** is configured with custom color variables
- **CSS custom properties** for theme support (light/dark mode ready)
- **Utility classes** for consistent spacing and styling
- **Component variants** using `class-variance-authority`

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run astro` - Run Astro CLI commands

## 🔧 Configuration

### Path Aliases

TypeScript and Vite are configured with path aliases:

- `@/*` maps to `src/*`
- `@/components/*` maps to `src/components/*`
- `@/lib/*` maps to `src/lib/*`

### Tailwind Configuration

Custom colors and theme configuration can be found in `tailwind.config.mjs`.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🔗 Useful Links

- [Astro Documentation](https://docs.astro.build/)
- [React Documentation](https://reactjs.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Shadcn UI Documentation](https://ui.shadcn.com/)
- [Vite Documentation](https://vitejs.dev/guide/)
