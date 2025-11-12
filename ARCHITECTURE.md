# Architecture Documentation

## Feature-Sliced Design (FSD)

This project follows Feature-Sliced Design - a modern architectural methodology for frontend applications.

### Core Concepts

#### 1. Layers (Vertical Slicing)

Layers are arranged from bottom to top by scope and responsibility:

```
┌─────────────────────────────────────────────┐
│  app        - App initialization            │
├─────────────────────────────────────────────┤
│  pages      - Page compositions             │
├─────────────────────────────────────────────┤
│  widgets    - Complex UI blocks             │
├─────────────────────────────────────────────┤
│  features   - User interactions & actions   │
├─────────────────────────────────────────────┤
│  entities   - Business entities & models    │
├─────────────────────────────────────────────┤
│  shared     - Reusable infrastructure       │
└─────────────────────────────────────────────┘
```

#### 2. Slices (Horizontal Slicing)

Within each layer (except `shared`), code is divided into slices by business domain:

```
features/
  ├── auth/
  ├── booking/
  └── payment/
```

#### 3. Segments

Standard segments within each slice:

- `ui/` - UI components
- `api/` - Backend interactions
- `model/` - Business logic and state
- `lib/` - Infrastructure utilities
- `config/` - Configuration
- `types/` - TypeScript types

### Import Rules

**Golden Rule**: A module can only import from layers strictly below it.

```typescript
// ✅ Allowed
import { Button } from '@/shared/ui'           // pages → shared
import { User } from '@/entities/user'          // features → entities
import { BookingForm } from '@/features/booking' // pages → features

// ❌ Forbidden
import { HomePage } from '@/pages/home'         // shared → pages (upward)
import { BookingCard } from '@/widgets/booking' // entities → widgets (upward)
```

### Layer Responsibilities

#### Shared Layer

Reusable components and utilities with no business logic:

```typescript
// src/shared/ui/Button.tsx
export function Button({ variant, size, ...props }) {
  return <button className={cn(buttonVariants({ variant, size }))} {...props} />
}

// src/shared/lib/utils.ts
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

**Rules**:
- Must be completely reusable
- No business logic
- No dependencies on other layers
- Can be used in any project

#### Entities Layer

Business entities and their data:

```typescript
// src/entities/vehicle/model/types.ts
export interface Vehicle {
  id: string
  type: 'sedan' | 'suv' | 'van'
  capacity: number
  available: boolean
}

// src/entities/vehicle/ui/VehicleCard.tsx
export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return <Card>...</Card>
}

// src/entities/vehicle/api/vehicleApi.ts
export const vehicleApi = {
  getById: (id: string) => fetch(`/api/vehicles/${id}`),
  getAll: () => fetch('/api/vehicles'),
}
```

**Rules**:
- Represent business domain models
- Can depend on: `shared`
- No user interactions (that's for features)

#### Features Layer

User interactions and business features:

```typescript
// src/features/book-vehicle/ui/BookingForm.tsx
export function BookingForm({ vehicleId }: Props) {
  const handleSubmit = () => {
    // Business logic for booking
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input {...} />
      <Button type="submit">Book Now</Button>
    </form>
  )
}

// src/features/book-vehicle/model/useBooking.ts
export function useBooking() {
  // Feature-specific business logic
}
```

**Rules**:
- Implement user actions
- Can depend on: `entities`, `shared`
- Contain business logic
- Should be composable

#### Widgets Layer

Large, complex UI blocks composed of features and entities:

```typescript
// src/widgets/header/ui/Header.tsx
export function Header() {
  return (
    <header>
      <Logo />
      <Navigation />
      <UserMenu />  {/* from features/auth */}
    </header>
  )
}
```

**Rules**:
- Composite components
- Can depend on: `features`, `entities`, `shared`
- Rarely contain business logic

#### Pages Layer

Page-level compositions:

```typescript
// src/pages/booking/index.tsx
export function BookingPage() {
  return (
    <>
      <Header />           {/* widget */}
      <VehicleList />      {/* widget */}
      <BookingForm />      {/* feature */}
      <Footer />           {/* widget */}
    </>
  )
}
```

**Rules**:
- Pure composition, no logic
- Can depend on: `widgets`, `features`, `entities`, `shared`
- One page per route

#### App Layer

Application initialization and global providers:

```typescript
// src/app/App.tsx
export function App() {
  return (
    <QueryClientProvider>
      <ThemeProvider>
        <Router>
          <Routes />
        </Router>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
```

**Rules**:
- Global initialization only
- Can depend on all layers
- No business logic

## SOLID Principles

### Single Responsibility Principle (SRP)

Each component has one reason to change:

```typescript
// ✅ Good: Button only handles button behavior
export function Button({ variant, size, onClick, children }) {
  return <button onClick={onClick}>...</button>
}

// ❌ Bad: Button with mixed concerns
export function Button({ variant, onClick, fetchData, userId }) {
  useEffect(() => fetchData(userId), [userId]) // API logic in UI
  return <button onClick={onClick}>...</button>
}
```

### Open/Closed Principle (OCP)

Open for extension, closed for modification:

```typescript
// ✅ Good: Extend via variants
const buttonVariants = cva("base-styles", {
  variants: {
    variant: {
      default: "...",
      destructive: "...",
      // Easy to add new variants without modifying core
    }
  }
})

// Users can extend:
<Button variant="destructive">Delete</Button>
```

### Liskov Substitution Principle (LSP)

Components can be replaced with their variants:

```typescript
// All these work the same way
<Button>Click</Button>
<Button variant="outline">Click</Button>
<Button variant="ghost">Click</Button>
```

### Interface Segregation Principle (ISP)

Minimal, focused component APIs:

```typescript
// ✅ Good: Clean, focused API
interface ButtonProps {
  variant?: 'default' | 'destructive'
  size?: 'sm' | 'default' | 'lg'
  disabled?: boolean
}

// ❌ Bad: Bloated API
interface ButtonProps {
  variant?: string
  size?: string
  color?: string
  backgroundColor?: string
  hoverColor?: string
  // ... 20 more props
}
```

### Dependency Inversion Principle (DIP)

Depend on abstractions, not concretions:

```typescript
// ✅ Good: Depend on Radix primitives (abstraction)
import { Slot } from '@radix-ui/react-slot'

export function Button({ asChild, ...props }) {
  const Comp = asChild ? Slot : 'button'
  return <Comp {...props} />
}

// Now Button can be anything:
<Button asChild>
  <Link href="/">Home</Link>
</Button>
```

## DRY (Don't Repeat Yourself)

### Design Tokens

Single source of truth for design values:

```json
// tokens/color/base.json
{
  "color": {
    "brand": {
      "primary": { "value": "#3b82f6" }
    }
  }
}
```

Used everywhere:

```css
/* Generated CSS */
:root {
  --color-brand-primary: #3b82f6;
}
```

```javascript
// Tailwind config
colors: {
  'brand-primary': 'var(--color-brand-primary)'
}
```

```tsx
// Components
<Button className="bg-brand-primary">Click</Button>
```

### Component Variants (CVA)

Reusable variant logic:

```typescript
// Define once
const buttonVariants = cva("base", {
  variants: { ... }
})

// Use everywhere
export function Button({ variant, size, className }) {
  return (
    <button className={cn(buttonVariants({ variant, size, className }))} />
  )
}
```

### Utilities

Centralized helper functions:

```typescript
// src/shared/lib/utils.ts
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date) { ... }
export function debounce(fn: Function, ms: number) { ... }
```

## Best Practices

1. **Start from bottom up**: Build `shared` → `entities` → `features` → `widgets` → `pages`
2. **Keep layers isolated**: Never import from same or higher layers
3. **Composition over inheritance**: Compose small components into larger ones
4. **Co-locate related code**: Keep UI, logic, and tests together
5. **Type everything**: Full TypeScript coverage
6. **Test user behavior**: Test what users do, not implementation
7. **Document with Storybook**: Every component needs stories

## References

- [Feature-Sliced Design](https://feature-sliced.design/)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)
- [Atomic Design](https://bradfrost.com/blog/post/atomic-web-design/)
