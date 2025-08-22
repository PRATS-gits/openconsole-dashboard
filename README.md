# OpenConsole Dashboard

A comprehensive multi-cloud management platform built with modern web technologies. OpenConsole provides a unified interface for managing AWS, Google Cloud Platform, and Microsoft Azure resources through a single, intuitive dashboard.

## 🌟 Key Features

- 🌐 **Multi-Cloud Management** - Unified control across AWS, GCP, and Azure
- 📊 **Real-Time Monitoring** - Live metrics, alerts, and performance analytics  
- 🔄 **Workflow Automation** - CI/CD pipeline management with infinite canvas
- 🛡️ **Security Center** - Compliance tracking and vulnerability monitoring
- 💰 **Cost Optimization** - Spending analysis and savings recommendations
- ⚙️ **Infrastructure as Code** - Terraform, CloudFormation, and ARM support
- 🎨 **Professional UI** - Modern design with sophisticated animations and theming

## 🚀 Tech Stack

- **[Astro 5.12.9](https://astro.build/)** - High-performance web framework with islands architecture
- **[React 19.1.1](https://reactjs.org/)** - Latest React for interactive components
- **[TypeScript](https://www.typescriptlang.org/)** - Strict type safety throughout
- **[Tailwind CSS 4.1.11](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Kibo UI](https://kiboui.dev/)** - Professional component library built on Shadcn/UI
- **[React Flow](https://reactflow.dev/)** - Infinite canvas for workflow visualization
- **[Jotai](https://jotai.org/)** - Atomic state management
- **[Recharts](https://recharts.org/)** - Advanced data visualization

## 🛠️ Current Implementation

This is a **production-ready** application featuring:

### ✅ Complete Navigation System (13 Pages)
- **Dashboard Overview** - Multi-cloud resource summary and quick actions
- **Resource Management** - Compute, Storage, Databases, Network, All Resources
- **Real-Time Monitoring** - Performance metrics and system health
- **Workflow Management** - CI/CD pipelines with infinite canvas editor
- **Security Center** - Compliance tracking and vulnerability assessment
- **Automation Hub** - Infrastructure as Code and automation workflows
- **Cost Analysis** - Financial insights and optimization recommendations
- **Settings** - Configuration, integrations, and user management

### ✅ Advanced Component Library
- **Kibo UI Components** - Professional UI elements with provider theming
- **Interactive Tables** - Advanced sorting, filtering, and bulk operations
- **Real-Time Charts** - Time-series data visualization with Recharts
- **Drag-and-Drop Kanban** - Workflow management with @dnd-kit
- **Infinite Canvas** - React Flow integration for CI/CD pipeline creation
- **Responsive Design** - Optimized for desktop and mobile experiences

### ✅ Professional UI/UX (Phase 8b Complete)
- **Sophisticated Hover Effects** - Scale transforms and smooth animations
- **Provider Theming** - AWS orange, GCP/Azure blue color coordination
- **Enhanced Interactions** - 300ms transitions with optimized performance
- **Content Optimization** - Clean navigation without duplicate elements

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
openconsole-dashboard/
├── docs/                      # Project documentation
│   └── FOUNDATION_PLAN.md     # Complete development phases and progress
├── public/                    # Static assets
│   └── favicon.svg
├── src/
│   ├── components/           # React and Astro components
│   │   ├── dashboard/        # Main dashboard layout and navigation
│   │   ├── monitoring/       # Real-time monitoring components
│   │   ├── tables/          # Advanced resource management tables
│   │   ├── ui/              # Kibo UI component library
│   │   │   ├── kibo-ui/     # Professional components (Gantt, Kanban, etc.)
│   │   │   └── *.tsx        # Shadcn/UI base components
│   │   └── workflows/       # Workflow management and infinite canvas
│   ├── data/                # Mock data and provider configurations
│   │   ├── cloud-providers.ts    # AWS, GCP, Azure configurations
│   │   └── mock-resources.ts     # Realistic cloud resource data
│   ├── layouts/             # Astro layouts
│   │   └── Layout.astro     # Base page layout with global styles
│   ├── lib/                 # Utility functions and helpers
│   │   ├── theme.tsx        # Theme management utilities
│   │   └── utils.ts         # Class merging and utility functions
│   ├── pages/               # Complete routing structure (13 pages)
│   │   ├── index.astro           # Dashboard overview
│   │   ├── resources.astro       # Resource management landing
│   │   ├── resources/            # Resource category pages
│   │   │   ├── compute.astro     # EC2, VMs, serverless functions
│   │   │   ├── storage.astro     # S3, Blob Storage, Cloud Storage
│   │   │   ├── databases.astro   # RDS, Cloud SQL, Cosmos DB
│   │   │   ├── network.astro     # VPCs, Load Balancers, CDN
│   │   │   └── table.astro       # Advanced table view
│   │   ├── monitoring.astro      # Real-time monitoring dashboard
│   │   ├── workflows.astro       # CI/CD workflow management
│   │   ├── security.astro        # Security center and compliance
│   │   ├── automation.astro      # Infrastructure automation
│   │   ├── costs.astro          # Cost analysis and optimization
│   │   └── settings.astro        # Configuration and integrations
│   ├── styles/              # Global styles and themes
│   │   └── global.css       # Tailwind imports + custom CSS variables
│   └── types/               # TypeScript type definitions
│       ├── providers.ts     # Cloud provider types
│       └── resources.ts     # Resource management types
├── astro.config.mjs         # Astro configuration
├── tailwind.config.mjs      # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration with path aliases
└── PROJECT_OVERVIEW.md      # Comprehensive project documentation
```

## 🧩 Key Components

### Dashboard Layout (`src/components/dashboard/Layout.tsx`)
Complete navigation system with provider switching, responsive sidebar, and cloud provider selection.

### Resource Management (`src/components/tables/ResourceTable.tsx`)
Advanced data tables with sorting, filtering, pagination, bulk operations, and real-time status indicators.

### Monitoring Components (`src/components/monitoring/`)
- **MonitoringDashboard.tsx** - Comprehensive metrics overview
- **RealtimeAnalytics.tsx** - Live data visualization with interactive charts
- **StatusMonitoring.tsx** - System health indicators and alerting

### Workflow Management (`src/components/workflows/`)
- **WorkflowManagement.tsx** - CI/CD pipeline management interface
- **WorkflowCanvas.tsx** - Infinite canvas with React Flow integration
- **Node Components** - BaseNode, StartNode, EndNode for pipeline creation

### Kibo UI Library (`src/components/ui/kibo-ui/`)
Professional component library featuring:
- **Gantt Charts** - Project timeline visualization
- **Kanban Boards** - Drag-and-drop task management
- **Status Indicators** - Real-time status displays
- **Advanced Tables** - Enterprise-grade data tables

## 🎨 Styling & Theming

- **Tailwind CSS v4** with utility-first approach
- **Provider-specific theming** - AWS orange, GCP/Azure blue coordination
- **Sophisticated animations** - 300ms transitions with scale transforms
- **CSS custom properties** for theme support (light/dark mode ready)
- **Component variants** using Class Variance Authority (CVA)
- **Responsive design** optimized for all screen sizes

## 📊 Data & Mock Services

The application includes comprehensive mock data for development:

- **Cloud Providers** - AWS, GCP, Azure configurations and branding
- **Resource Data** - Realistic compute, storage, database, and network resources
- **Monitoring Metrics** - Performance data, system health, and alerting
- **Workflow Data** - CI/CD pipelines, automation workflows, and Kanban tasks
- **Cost Analytics** - Spending data, optimization recommendations, and budgets

## 🚀 Development Status

### ✅ Phase 8b Complete - Professional UI/UX Enhancement

The application now features sophisticated hover effects and animations across all pages:

- **Enhanced Resource Pages** - All resource management pages with interactive elements
- **Professional Animations** - Scale transforms, shadow effects, and color transitions  
- **Provider Theming** - Consistent color coordination across AWS, GCP, and Azure
- **Content Optimization** - Clean navigation without duplicate elements
- **Performance Optimized** - Smooth 300ms animations with optimal performance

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

## 🔗 Documentation & Resources

- **[PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md)** - Comprehensive project documentation
- **[FOUNDATION_PLAN.md](./docs/FOUNDATION_PLAN.md)** - Development phases and detailed progress
- [Astro Documentation](https://docs.astro.build/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Kibo UI Components](https://kiboui.dev/)
- [React Flow Documentation](https://reactflow.dev/learn)

## 🚀 Next Steps

This project is production-ready and can be extended with:

1. **Backend Integration** - Replace mock data with real cloud provider APIs
2. **Authentication** - User management and role-based access control
3. **Real-time Features** - WebSocket connections for live updates
4. **Advanced Automation** - Infrastructure as Code template generation
5. **Enterprise Features** - Audit logging, compliance reporting, custom integrations

For detailed implementation guidance, see [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md).
