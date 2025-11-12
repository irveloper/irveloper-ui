# Contributing Guide

Thank you for contributing to the Ground Transportation Design System! This guide will help you maintain the high quality and architectural standards of this project.

## Code of Conduct

- Write clean, readable, maintainable code
- Follow SOLID principles
- Respect Feature-Sliced Design architecture
- Prioritize accessibility
- Test your code
- Document your components

## Getting Started

1. Fork and clone the repository
2. Install dependencies: `npm install`
3. Build design tokens: `npm run build:tokens`
4. Start Storybook: `npm run storybook`

## Development Workflow

### 1. Create a New Component

Follow this checklist for every new component:

#### File Structure

```
src/shared/ui/NewComponent/
├── NewComponent.tsx          # Component implementation
├── NewComponent.test.tsx     # Unit tests
├── NewComponent.stories.tsx  # Storybook stories
└── index.ts                  # Public API export
```

#### Component Template

```typescript
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/shared/lib/utils"

// 1. Define variants with CVA
const newComponentVariants = cva(
  "base-classes-here",
  {
    variants: {
      variant: {
        default: "...",
        // Add more variants
      },
      size: {
        default: "...",
        // Add more sizes
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// 2. Define props interface
export interface NewComponentProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof newComponentVariants> {
  // Add custom props
}

// 3. Implement component
const NewComponent = React.forwardRef<
  HTMLDivElement,
  NewComponentProps
>(({ className, variant, size, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(newComponentVariants({ variant, size, className }))}
      {...props}
    />
  )
})
NewComponent.displayName = "NewComponent"

export { NewComponent, newComponentVariants }
```

#### Test Template

```typescript
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NewComponent } from './NewComponent'

describe('NewComponent', () => {
  it('renders correctly', () => {
    render(<NewComponent>Content</NewComponent>)
    expect(screen.getByText('Content')).toBeInTheDocument()
  })

  it('handles user interactions', async () => {
    const handleClick = vi.fn()
    render(<NewComponent onClick={handleClick}>Click</NewComponent>)

    await userEvent.click(screen.getByText('Click'))
    expect(handleClick).toHaveBeenCalled()
  })

  it('applies variants correctly', () => {
    render(<NewComponent variant="custom">Test</NewComponent>)
    expect(screen.getByText('Test')).toHaveClass('expected-class')
  })
})
```

#### Story Template

```typescript
import type { Meta, StoryObj } from '@storybook/react'
import { NewComponent } from './NewComponent'

const meta = {
  title: 'Shared/UI/NewComponent',
  component: NewComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'custom'],
    },
  },
} satisfies Meta<typeof NewComponent>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Content',
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-4">
      <NewComponent variant="default">Default</NewComponent>
      <NewComponent variant="custom">Custom</NewComponent>
    </div>
  ),
}
```

### 2. Feature-Sliced Design Rules

#### Determine the Right Layer

Ask yourself:

1. **Is it reusable with no business logic?** → `shared`
2. **Is it a business entity?** → `entities`
3. **Does it handle user interaction?** → `features`
4. **Is it a large composition?** → `widgets`
5. **Is it a full page?** → `pages`
6. **Is it app-level initialization?** → `app`

#### Import Rules

```typescript
// ✅ ALLOWED
import { Button } from '@/shared/ui'         // Any layer → shared
import { User } from '@/entities/user'        // features/widgets/pages → entities
import { BookForm } from '@/features/booking' // widgets/pages → features

// ❌ FORBIDDEN
import { HomePage } from '@/pages/home'       // Lower layer → higher layer
import { Header } from '@/widgets/header'     // entities → widgets
```

### 3. Design Tokens

#### Adding New Tokens

1. Add to appropriate JSON file in `tokens/`:

```json
// tokens/color/base.json
{
  "color": {
    "brand": {
      "tertiary": {
        "value": "#10b981",
        "type": "color",
        "description": "Tertiary brand color"
      }
    }
  }
}
```

2. Build tokens:

```bash
npm run build:tokens
```

3. Use in Tailwind config:

```javascript
// tailwind.config.js
colors: {
  'brand-tertiary': 'var(--color-brand-tertiary)',
}
```

4. Use in components:

```tsx
<div className="bg-brand-tertiary">...</div>
```

### 4. Testing Requirements

All components must have:

- **Unit tests** with >80% coverage
- **User interaction tests**
- **Accessibility tests** (built into Testing Library)
- **Variant tests**

Run tests:

```bash
npm test                # Run all tests
npm run test:ui         # Interactive UI
npm run test:coverage   # Coverage report
```

### 5. Documentation

#### Component Documentation

Every component needs:

1. **TypeScript types** with JSDoc comments
2. **Storybook stories** for all variants
3. **README** section in main README.md

Example:

```typescript
/**
 * Button component with multiple variants and sizes
 *
 * @example
 * ```tsx
 * <Button variant="default">Click me</Button>
 * <Button variant="destructive">Delete</Button>
 * ```
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style of the button */
  variant?: 'default' | 'destructive' | 'outline' | 'ghost'
  /** Size of the button */
  size?: 'sm' | 'default' | 'lg'
  /** Render as child element */
  asChild?: boolean
}
```

## Code Quality Standards

### TypeScript

- **No `any` types** (use `unknown` if necessary)
- **Explicit return types** for functions
- **Interface over type** for public APIs
- **Strict mode** enabled

### Styling

- **Use design tokens** - Never hard-code values
- **Use Tailwind classes** - No inline styles
- **Use `cn()` utility** - For class merging
- **Mobile-first** - Responsive by default

### Accessibility

- **Semantic HTML** - Use proper elements
- **ARIA labels** - When semantic HTML isn't enough
- **Keyboard navigation** - All interactive elements
- **Focus indicators** - Visible and styled
- **Color contrast** - WCAG AA minimum

### Performance

- **React.forwardRef** - For ref support
- **Memoization** - Use wisely (don't over-optimize)
- **Code splitting** - Lazy load when appropriate
- **Tree shaking** - Proper exports

## Pull Request Process

1. **Create a feature branch**: `feat/component-name`
2. **Write code** following all guidelines
3. **Write tests** with >80% coverage
4. **Create Storybook stories**
5. **Update documentation**
6. **Run all checks**:
   ```bash
   npm run build:tokens
   npm test
   npm run build
   npm run build-storybook
   ```
7. **Create PR** with clear description
8. **Address review feedback**

## Commit Message Convention

Follow Conventional Commits:

```
feat: add Badge component
fix: correct Button hover state
docs: update README with Badge examples
test: add Input component tests
refactor: improve Card composition
style: format Button component
chore: update dependencies
```

## Questions?

- Check the [Architecture Guide](./ARCHITECTURE.md)
- Review existing components for examples
- Ask in GitHub Discussions

## License

By contributing, you agree that your contributions will be licensed under the ISC License.
