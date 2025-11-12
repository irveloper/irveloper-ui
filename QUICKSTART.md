# Quick Start Guide

Get up and running with the Ground Transportation Design System in 5 minutes.

## Prerequisites

- Node.js 18+ (check with `node --version`)
- npm or pnpm

## Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd ground-transportation-ds

# Install dependencies
npm install

# Build design tokens
npm run build:tokens
```

## Run Storybook

The fastest way to explore the design system:

```bash
npm run storybook
```

Visit `http://localhost:6006` to see:
- All components with interactive controls
- Live code examples
- Accessibility testing
- Dark mode support

## Run Example App

See the design system in action:

```bash
npm run dev
```

Visit `http://localhost:5173` to see the example homepage showcasing all components.

## Run Tests

```bash
# Run all tests
npm test

# Watch mode (recommended during development)
npm test -- --watch

# With UI
npm run test:ui

# With coverage
npm run test:coverage
```

## Use Components

### Basic Usage

```tsx
import { Button, Card, CardHeader, CardTitle, CardContent } from '@/shared/ui'

function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hello World</CardTitle>
      </CardHeader>
      <CardContent>
        <Button variant="default">Click me</Button>
      </CardContent>
    </Card>
  )
}
```

### With Variants

```tsx
import { Button, Badge } from '@/shared/ui'

function Actions() {
  return (
    <div className="flex gap-2">
      <Button variant="default">Save</Button>
      <Button variant="outline">Cancel</Button>
      <Button variant="destructive">Delete</Button>

      <Badge variant="success">Completed</Badge>
      <Badge variant="warning">Pending</Badge>
    </div>
  )
}
```

### Form Example

```tsx
import { Input, Label, Button } from '@/shared/ui'

function LoginForm() {
  return (
    <form className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="you@example.com"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
        />
      </div>

      <Button type="submit" className="w-full">
        Sign In
      </Button>
    </form>
  )
}
```

## Project Structure

```
src/
├── app/              # App initialization
├── pages/            # Page components
└── shared/           # Reusable components
    └── ui/           # Import components from here!
```

## Import Pattern

Always use path aliases:

```tsx
// ✅ Good
import { Button } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'

// ❌ Bad
import { Button } from '../../../shared/ui/Button'
```

## Available Components

### Buttons & Actions
- `Button` - Primary action component

### Form Controls
- `Input` - Text input
- `Label` - Form labels
- `Select` - Dropdown selection

### Display
- `Badge` - Status indicators
- `Card` - Container with sections

## Design Tokens

All design tokens are available in Tailwind classes:

```tsx
// Colors
<div className="bg-brand-primary text-white">

// Spacing (8pt grid)
<div className="p-4 gap-6 mt-8">

// Shadows
<Card className="shadow-md">

// Radius
<Button className="rounded-lg">
```

## Common Patterns

### Responsive Design

```tsx
<div className="
  grid
  grid-cols-1
  md:grid-cols-2
  lg:grid-cols-3
  gap-4
">
  <Card>...</Card>
  <Card>...</Card>
  <Card>...</Card>
</div>
```

### Conditional Styling

```tsx
import { cn } from '@/shared/lib/utils'

function ConditionalButton({ isPrimary }) {
  return (
    <Button
      className={cn(
        "w-full",
        isPrimary && "bg-brand-primary",
        !isPrimary && "bg-brand-secondary"
      )}
    >
      Click
    </Button>
  )
}
```

### Composition

```tsx
function SuccessCard({ title, message }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Badge variant="success">Success</Badge>
          <CardTitle>{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p>{message}</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline">Close</Button>
      </CardFooter>
    </Card>
  )
}
```

## Next Steps

1. **Read the docs**:
   - [README.md](./README.md) - Overview
   - [ARCHITECTURE.md](./ARCHITECTURE.md) - Architecture details
   - [DESIGN_TOKENS.md](./DESIGN_TOKENS.md) - Token system

2. **Explore Storybook**:
   - Play with component props
   - Copy code examples
   - Test accessibility

3. **Build something**:
   - Create a new page in `src/pages/`
   - Compose components
   - Follow FSD principles

4. **Contribute**:
   - Read [CONTRIBUTING.md](./CONTRIBUTING.md)
   - Add new components
   - Write tests
   - Create stories

## Troubleshooting

### TypeScript Errors

```bash
# Check for errors
npx tsc --noEmit

# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Tokens Not Updating

```bash
# Rebuild tokens
npm run build:tokens
```

### Storybook Issues

```bash
# Clear cache and restart
rm -rf node_modules/.cache
npm run storybook
```

## Support

- Check [README.md](./README.md) for detailed documentation
- Review [Storybook](http://localhost:6006) for examples
- Read [ARCHITECTURE.md](./ARCHITECTURE.md) for patterns

## Resources

- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Radix UI](https://www.radix-ui.com/)
- [Feature-Sliced Design](https://feature-sliced.design/)

---

**Ready to build amazing UIs! 🚀**
