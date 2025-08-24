/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "2rem", 
        lg: "4rem",
        xl: "5rem",
        "2xl": "6rem",
      },
      screens: {
        sm: "640px",
        md: "768px", 
        lg: "1024px",
        xl: "1280px",
        "2xl": "1400px",
      },
    },
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px", 
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      spacing: {
        '4.5': '1.125rem',
        '5.5': '1.375rem',
        '6.5': '1.625rem',
        '7.5': '1.875rem',
        '8.5': '2.125rem',
        '9.5': '2.375rem',
        '10.5': '2.625rem',
        '11.5': '2.875rem',
        '12.5': '3.125rem',
        '13': '3.25rem',
        '15': '3.75rem',
        '17': '4.25rem',
        '18': '4.5rem',
        '19': '4.75rem',
        '21': '5.25rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
      },
      maxWidth: {
        '8xl': '90rem',
        '9xl': '100rem',
      },
      colors: {
        // Legacy Shadcn/UI Variables (HSL format)
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
        
        // Tweakcn-Compatible Duotone Color System (OKLCH format)
        // 4 Core Color Schemes with Hardware-Accelerated Transitions
        duotone: {
          primary: "var(--duotone-primary)",
          secondary: "var(--duotone-secondary)",
          background: "var(--duotone-background)",
          surface: "var(--duotone-surface)",
          // Hardware-accelerated hover states
          "primary-hover": "var(--duotone-primary-hover)",
          "secondary-hover": "var(--duotone-secondary-hover)",
        },
        
        // Provider-Specific Duotone Colors
        provider: {
          primary: "var(--provider-primary)",
          secondary: "var(--provider-secondary)",
          background: "var(--provider-background)",
          surface: "var(--provider-surface)",
        },
        
        // Core Color Scheme System (Tweakcn Methodology)
        scheme: {
          neutral: {
            primary: "var(--scheme-neutral-primary)",
            secondary: "var(--scheme-neutral-secondary)",
          },
          blue: {
            primary: "var(--scheme-blue-primary)",
            secondary: "var(--scheme-blue-secondary)",
          },
          semantic: {
            primary: "var(--scheme-semantic-primary)",
            secondary: "var(--scheme-semantic-secondary)",
          },
          provider: {
            primary: "var(--scheme-provider-primary)",
            secondary: "var(--scheme-provider-secondary)",
          },
        },
      },
      
      // Provider-Specific Typography System
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "sans-serif"],
        'aws': ["'AWS Ember'", "'Inter'", "'Helvetica Neue'", "-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
        'gcp': ["'GCP Sans'", "'Roboto'", "-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
        'azure': ["'Segoe UI Variable'", "'Segoe UI'", "'Aptos'", "-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
        'provider': ["var(--font-family-provider)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      
      // Typography optimization
      fontSize: {
        'aws-xs': ['0.75rem', { lineHeight: '1.5', letterSpacing: '-0.011em' }],
        'aws-sm': ['0.875rem', { lineHeight: '1.5', letterSpacing: '-0.011em' }],
        'aws-base': ['1rem', { lineHeight: '1.5', letterSpacing: '-0.011em' }],
        'aws-lg': ['1.125rem', { lineHeight: '1.25', letterSpacing: '-0.025em' }],
        'aws-xl': ['1.25rem', { lineHeight: '1.25', letterSpacing: '-0.025em' }],
        
        'gcp-xs': ['0.75rem', { lineHeight: '1.5', letterSpacing: '-0.0075em' }],
        'gcp-sm': ['0.875rem', { lineHeight: '1.5', letterSpacing: '-0.0075em' }],
        'gcp-base': ['1rem', { lineHeight: '1.5', letterSpacing: '-0.0075em' }],
        'gcp-lg': ['1.125rem', { lineHeight: '1.3', letterSpacing: '-0.02em' }],
        'gcp-xl': ['1.25rem', { lineHeight: '1.3', letterSpacing: '-0.02em' }],
        
        'azure-xs': ['0.75rem', { lineHeight: '1.4', letterSpacing: '-0.005em' }],
        'azure-sm': ['0.875rem', { lineHeight: '1.4', letterSpacing: '-0.005em' }],
        'azure-base': ['1rem', { lineHeight: '1.4', letterSpacing: '-0.005em' }],
        'azure-lg': ['1.125rem', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
        'azure-xl': ['1.25rem', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
      },
      
      // Hardware-Accelerated Transition System (Tweakcn Methodology)
      transitionProperty: {
        'colors': 'color, background-color, border-color, text-decoration-color, fill, stroke',
        'opacity': 'opacity',
        'shadow': 'box-shadow',
        'transform': 'transform',
        'duotone': 'color, background-color, border-color, opacity, transform',
        'theme': 'color, background-color, border-color, box-shadow, opacity',
      },
      
      transitionDuration: {
        '150': '150ms', // Optimized for duotone theme switching
        '200': '200ms',
        '250': '250ms',
        '350': '350ms',
      },
      
      transitionTimingFunction: {
        'duotone': 'cubic-bezier(0.4, 0, 0.2, 1)', // Optimized easing for theme transitions
        'theme': 'cubic-bezier(0.25, 0.1, 0.25, 1)', // Smooth theme switching
      },
      
      // Animation enhancements for Tweakcn compatibility
      animation: {
        "theme-fade": "theme-fade 150ms cubic-bezier(0.4, 0, 0.2, 1)",
        "duotone-shift": "duotone-shift 200ms ease-out",
        "provider-switch": "provider-switch 250ms cubic-bezier(0.25, 0.1, 0.25, 1)",
      },
      
      keyframes: {
        "theme-fade": {
          "0%": { opacity: "0.9" },
          "100%": { opacity: "1" },
        },
        "duotone-shift": {
          "0%": { transform: "scale(0.98)", opacity: "0.9" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "provider-switch": {
          "0%": { transform: "translateY(-2px)", opacity: "0.8" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [
    require('@tailwindcss/line-clamp'),
  ],
};
