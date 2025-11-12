# Ground Transportation Design System

A world-class, production-ready design system built with Feature-Sliced Design architecture, Tailwind CSS, shadcn/ui patterns, and SOLID principles.

## Architecture

This design system follows **Feature-Sliced Design (FSD)** methodology for maximum scalability, maintainability, and developer experience.

### Project Structure

```
ground-transportation-ds/
├── src/
│   ├── app/              # Application layer (providers, routing)
│   ├── pages/            # Page compositions
│   ├── widgets/          # Complex UI blocks (headers, footers)
│   ├── features/         # Business features (user actions)
│   ├── entities/         # Business entities (models, API)
│   └── shared/           # Shared resources
│       ├── ui/           # Reusable UI components
│       ├── lib/          # Utilities and helpers
│       ├── api/          # API clients
│       ├── config/       # Configuration
│       ├── types/        # TypeScript types
│       └── styles/       # Global styles
├── tokens/               # Design tokens (Style Dictionary)
│   ├── color/
│   ├── typography/
│   ├── spacing/
│   ├── shadow/
│   └── radius/
├── build/                # Generated design tokens
├── .storybook/           # Storybook configuration
└── tests/                # Test utilities

```

## Core Principles

### 1. SOLID Principles

- **Single Responsibility**: Each component does one thing well
- **Open/Closed**: Components are open for extension (variants), closed for modification
- **Liskov Substitution**: Components can be replaced with their variants
- **Interface Segregation**: Clean, minimal component APIs
- **Dependency Inversion**: Components depend on abstractions (CVA, Radix primitives)

### 2. DRY (Don't Repeat Yourself)

- Design tokens are single source of truth
- Component variants use CVA (Class Variance Authority)
- Utilities are centralized in `shared/lib`

### 3. Atomic Design

Components are organized from smallest to largest:
- Atoms: Button, Input, Badge, Label
- Molecules: Card (with header, content, footer)
- Organisms: Coming soon (Forms, Navigation)
- Templates: Coming soon (Page layouts)

## Tech Stack

- **React 19** - Latest React with modern patterns
- **TypeScript** - Type safety and better DX
- **Tailwind CSS** - Utility-first CSS framework
- **CVA** - Type-safe component variants
- **Radix UI** - Accessible, unstyled primitives
- **Style Dictionary** - Design token management
- **Storybook 10** - Component documentation and testing
- **Vitest** - Fast, modern unit testing
- **Testing Library** - User-centric testing utilities

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
# Build design tokens
npm run build:tokens

# Start Storybook
npm run storybook

# Run tests
npm test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## Design Tokens

Design tokens are managed with **Style Dictionary** and stored in `tokens/` directory.

### Token Categories

- **Colors**: Brand, semantic, neutral palettes
- **Typography**: Font families, sizes, weights, line heights
- **Spacing**: Consistent spacing scale
- **Shadows**: Elevation system
- **Border Radius**: Rounding scales

### Building Tokens

```bash
npm run build:tokens
```

This generates:
- CSS variables in `build/css/variables.css`
- JavaScript exports in `build/js/tokens.js`

## Components

### Button

A versatile button component with multiple variants and sizes.

```tsx
import { Button } from '@/shared/ui'

<Button variant="default">Click me</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>

<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
```

### Card

A container component for grouping related content.

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/shared/ui'

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content goes here</CardContent>
  <CardFooter>Footer actions</CardFooter>
</Card>
```

### Input

Form input with label support and accessibility.

```tsx
import { Input, Label } from '@/shared/ui'

<div>
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="Enter email" />
</div>
```

### Badge

Status indicators and tags.

```tsx
import { Badge } from '@/shared/ui'

<Badge>Default</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="destructive">Error</Badge>
```

## Testing

Tests are written with Vitest and Testing Library, following user-centric testing patterns.

```bash
# Run tests
npm test

# Watch mode
npm test -- --watch

# Coverage
npm run test:coverage
```

Example test:

```tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './Button'

it('handles clicks', async () => {
  const handleClick = vi.fn()
  render(<Button onClick={handleClick}>Click</Button>)

  await userEvent.click(screen.getByRole('button'))
  expect(handleClick).toHaveBeenCalled()
})
```

## Storybook

Interactive component documentation and testing.

```bash
npm run storybook
```

Visit `http://localhost:6006` to explore components.

## Best Practices

### Component Development

1. **Start with tokens**: Use design tokens, not hard-coded values
2. **Compose, don't duplicate**: Build complex components from simpler ones
3. **Type everything**: Full TypeScript coverage
4. **Test user behavior**: Focus on what users do, not implementation
5. **Document with stories**: Every component needs Storybook stories
6. **Accessibility first**: Use Radix primitives for A11y

### File Organization (FSD)

```
shared/ui/Button/
├── Button.tsx           # Component implementation
├── Button.test.tsx      # Unit tests
├── Button.stories.tsx   # Storybook stories
└── index.ts            # Public API
```

### Import Rules

Follow FSD import rules:
- ✅ `shared` → nothing (lowest layer)
- ✅ `entities` → `shared`
- ✅ `features` → `entities`, `shared`
- ✅ `widgets` → `features`, `entities`, `shared`
- ✅ `pages` → `widgets`, `features`, `entities`, `shared`
- ✅ `app` → all layers

Never import from same or higher layers.

## TypeScript Paths

Configured in `tsconfig.json`:

```tsx
import { Button } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import type { User } from '@/entities/user'
```

## Contributing

1. Create components in appropriate FSD layer
2. Add TypeScript types
3. Write unit tests (>80% coverage)
4. Create Storybook stories
5. Update documentation
6. Follow SOLID principles

## Scripts

```bash
npm run build:tokens      # Build design tokens
npm run dev               # Start Vite dev server
npm run build             # Production build
npm test                  # Run tests
npm run test:ui           # Test with UI
npm run test:coverage     # Coverage report
npm run storybook         # Start Storybook
npm run build-storybook   # Build Storybook
```

## License

ISC

---

Built with ❤️ following industry best practices and modern architecture patterns.
