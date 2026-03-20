# Angular Portfolio Website

A modern, high-performance developer portfolio built with Angular 19 and Tailwind CSS.

## Features

- **Modern Angular 19** - Latest Angular with standalone components
- **Tailwind CSS** - Utility-first CSS framework with custom design system
- **Dark/Light Theme** - Theme toggle with system preference detection
- **Responsive Design** - Mobile-first approach with breakpoints
- **Smooth Animations** - Custom animations and transitions
- **Glassmorphism UI** - Modern glass effects and soft shadows
- **GitHub Integration** - Dynamic repository fetching
- **SEO Optimized** - Meta tags, semantic HTML, and Open Graph support
- **Lazy Loading** - Optimized routing with code splitting

## Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── models/           # TypeScript interfaces
│   │   └── services/         # Core services (theme, data, GitHub)
│   ├── shared/
│   │   └── components/       # Reusable components
│   │       ├── button/
│   │       ├── badge/
│   │       ├── card/
│   │       ├── skeleton/
│   │       ├── navbar/
│   │       └── footer/
│   └── features/
│       ├── home/            # Home page with all sections
│       ├── projects/       # Projects page with GitHub integration
│       ├── experience/     # Experience timeline
│       ├── blog/           # Blog listing
│       └── contact/        # Contact form
├── styles.css              # Global styles and Tailwind
└── index.html              # Main HTML with SEO meta tags
```

## Sections

1. **Hero Section** - Animated introduction with CTAs
2. **About Me** - Professional summary and highlights
3. **Skills** - Categorized tech stack display
4. **Projects** - Featured projects with GitHub integration
5. **Experience** - Timeline-style career history
6. **Blog** - Technical articles listing
7. **Contact** - Contact form and social links

## Components

- `ButtonComponent` - Primary/secondary/ghost/outline variants
- `BadgeComponent` - Status badges with multiple color variants
- `CardComponent` - Glass cards with hover effects
- `SkeletonComponent` - Loading skeleton placeholders
- `ProjectCardComponent` - Project display with achievements
- `StatsCounterComponent` - Animated statistics
- `SkillsGridComponent` - Skills categorization display

## Services

- `ThemeService` - Dark/light theme management
- `PortfolioDataService` - Static data provider
- `GitHubService` - GitHub API integration

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Angular CLI 19+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Lint code
npm run lint
```

### Development Server

```bash
npm start
```

Navigate to `http://localhost:4200/`. The app will automatically reload on file changes.

## Customization

### Profile Information

Edit `src/app/core/services/portfolio-data.service.ts` to update:
- Profile name, title, and summary
- Projects and achievements
- Work experience
- Skills and technologies

### Theme Configuration

Edit `src/app/core/services/theme.service.ts` for theme logic.
Edit `tailwind.config.js` for color palette customization.

### GitHub Integration

Edit `src/environments/environment.ts` to update GitHub username:
```typescript
githubUsername: 'your-github-username'
```

## Design System

### Colors

- Primary: `primary-{50-900}` (Blue shades)
- Dark: `dark-{100-300}` (Custom dark palette)
- Accents: Purple, Pink, Cyan for gradients

### Typography

- Sans: Inter (primary font)
- Mono: Fira Code (code snippets)

### Animations

- `animate-float` - Floating effect
- `animate-pulse-slow` - Slow pulse
- `animate-slide-up` - Entry animation
- `animate-fade-in` - Fade in effect

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use for your own portfolio!
