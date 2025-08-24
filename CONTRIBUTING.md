# Contributing to OpenConsole Dashboard

## 🚀 Quick Start for Contributors

### Prerequisites
- Node.js 18+ 
- npm 9+
- Git

### Setup
```bash
git clone [repository-url]
cd openconsole-dashboard
npm install
npm run dev
```

## 📁 Project Structure

```
src/
├── components/           # React components organized by domain
│   ├── admin/           # Admin dashboard components
│   ├── dashboard/       # Main dashboard layout
│   ├── monitoring/      # System monitoring components
│   ├── settings/        # Application settings
│   ├── ui/             # Reusable UI components (Shadcn/UI + Kibo UI)
│   └── workflows/      # Workflow management components
├── data/               # Mock data and configurations
├── layouts/            # Astro layout components
├── lib/               # Utility functions and theme management
├── pages/             # Astro pages (file-based routing)
├── styles/            # Global styles and CSS
└── types/             # TypeScript type definitions
```

## 🛠️ Development Guidelines

### Code Standards
- **Zero Build Warnings Policy**: All PRs must maintain zero build warnings
- **Bundle Size Target**: Keep largest bundle under 215KB
- **TypeScript Strict Mode**: All code must pass strict TypeScript checks
- **Component Organization**: Place components in appropriate domain folders

### Component Guidelines
- Use functional components with hooks
- Implement proper TypeScript interfaces
- Follow Shadcn/UI patterns for UI components
- Use Tailwind CSS for styling (v4.1+)
- Implement responsive design (mobile-first)

### Import Organization
```tsx
// 1. React imports
import React from 'react';

// 2. Third-party libraries
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// 3. Internal components
import { CloudProvider } from './CloudProvider';

// 4. Types
import type { CloudProviderType } from '@/types/providers';
```

## 🧪 Testing & Quality

### Build Validation
```bash
npm run build        # Must complete with zero warnings
npm run type-check   # TypeScript validation
```

### Performance Targets
- **Theme Transitions**: Sub-200ms
- **Page Load**: <2s initial load
- **Bundle Size**: <215KB largest chunk
- **Build Time**: <15s clean build

## 🎨 UI/UX Standards

### Design System
- **Components**: Shadcn/UI v4 + Kibo UI + Origin UI
- **Icons**: Lucide React (latest)
- **Typography**: System fonts with fallbacks
- **Colors**: CSS custom properties for theme support
- **Animations**: Hardware-accelerated, 60fps

### Theme System
- Light/Dark mode support
- Duotone state management
- Provider-specific branding (AWS, GCP, Azure)
- Performance-optimized theme switching

## 📦 Dependencies

### Core Stack (Latest Versions)
- **Astro**: 5.13.3+ (Framework)
- **React**: 19.1.1+ (UI Library)
- **TypeScript**: 5.8.4+ (Type Safety)
- **Tailwind CSS**: 4.1.12+ (Styling)
- **Lucide React**: 0.541.0+ (Icons)

### Key Utilities
- `tailwind-merge`: 3.3.1+ (Class merging)
- `clsx`: Class name utilities
- `class-variance-authority`: Component variants

## 🔄 Workflow

### PR Guidelines
1. Create feature branch from `main`
2. Implement changes following code standards
3. Run `npm run build` to ensure zero warnings
4. Update documentation if needed
5. Create PR with descriptive title and details

### Commit Format
```
feat: Add new monitoring component
fix: Resolve theme switching bug
docs: Update contributing guidelines
perf: Optimize bundle size
refactor: Clean up unused imports
```

## 🐛 Troubleshooting

### Common Issues
- **Build Warnings**: Check for unused imports in affected files
- **Bundle Size**: Analyze with `npm run build` and optimize imports
- **Theme Issues**: Verify CSS custom property definitions
- **Type Errors**: Run `npm run type-check` for detailed info

### Getting Help
- Check existing issues and documentation
- Follow the project's coding standards
- Test thoroughly before submitting PRs

## 📋 Checklist for Contributors

- [ ] Code follows project structure guidelines
- [ ] Zero build warnings maintained
- [ ] TypeScript types properly defined
- [ ] Components are responsive and accessible
- [ ] Performance targets met
- [ ] Documentation updated if needed
- [ ] Git commit follows format guidelines

## 🎯 Current Development Phase

We're following a structured 6-phase development plan (see `docs/FRONTEND_PLAN.md`):

**Phase 1**: ✅ Complete Project Refactoring (COMPLETED)
- Zero build warnings achieved
- All packages updated
- Demo files removed
- Code quality improved

**Phase 2**: 🔄 Documentation Standardization (IN PROGRESS)

For detailed phase information, refer to `docs/FRONTEND_PLAN.md`.

---

Thank you for contributing to OpenConsole Dashboard! 🚀
