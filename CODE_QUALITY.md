# Code Quality Standards

## 🏆 World-Class Quality

This design system maintains **the highest code quality standards** used by senior engineers at top tech companies.

## ✅ Quality Assurance Tools

### ESLint Configuration

**Plugins Active:**
- ✅ `@typescript-eslint` - TypeScript-specific linting
- ✅ `react` - React best practices
- ✅ `react-hooks` - Hook rules enforcement
- ✅ `jsx-a11y` - Accessibility linting
- ✅ `prettier` - Code formatting
- ✅ `sonarjs` - Code complexity & duplication
- ✅ `security` - Security vulnerability detection
- ✅ `react-perf` - Performance anti-patterns

### Key Rules Enforced

#### TypeScript Quality
```json
{
  "@typescript-eslint/no-explicit-any": "error",        // NO any types!
  "@typescript-eslint/no-unused-vars": "error",         // No unused variables
  "@typescript-eslint/explicit-function-return-type": "off"  // Inferred types OK
}
```

#### Code Complexity
```json
{
  "sonarjs/cognitive-complexity": ["error", 15],        // Max complexity: 15
  "sonarjs/no-duplicate-string": ["error", 3],          // No duplicate strings
  "sonarjs/no-identical-functions": "error"              // No code duplication
}
```

#### Security
```json
{
  "security/detect-object-injection": "warn",           // Prevent injection attacks
  "security/detect-non-literal-regexp": "warn"          // Safe regex usage
}
```

#### Performance
```json
{
  "react-perf/jsx-no-new-object-as-prop": "warn",      // No inline objects
  "react-perf/jsx-no-new-array-as-prop": "warn",       // No inline arrays
  "react-perf/jsx-no-new-function-as-prop": "warn"     // No inline functions
}
```

## 📊 Quality Metrics

### Code Coverage
**Target: 80%+ coverage**

```bash
npm run test:coverage
```

**What we measure:**
- Statement coverage
- Branch coverage
- Function coverage
- Line coverage

### Complexity Metrics

**Cognitive Complexity**: Maximum 15
- Simple functions: < 5
- Medium functions: 5-10
- Complex functions: 10-15
- Refactor if: > 15

### Type Safety

**TypeScript Strict Mode:**
```json
{
  "strict": true,
  "noUnusedLocals": true,
  "noUnusedParameters": true,
  "noFallthroughCasesInSwitch": true
}
```

**Result:** 100% type coverage, zero runtime type errors

## 🎯 Code Quality Checklist

### Before Committing

- [ ] `npm run lint` - No errors
- [ ] `npm run format:check` - Properly formatted
- [ ] `npm run typecheck` - No type errors
- [ ] `npm test` - All tests pass
- [ ] Coverage > 80% for new code
- [ ] No `console.log` statements
- [ ] No `any` types
- [ ] Complexity < 15

### Before PR

- [ ] `npm run validate` - All checks pass
- [ ] Storybook stories added
- [ ] Documentation updated
- [ ] No accessibility violations
- [ ] Performance tested
- [ ] Breaking changes documented

## 🔍 Static Analysis

### SonarJS Rules

**Detect Code Smells:**
- Cognitive complexity too high
- Duplicated code blocks
- Identical functions
- Too many parameters
- Nested code blocks

**Example:**
```tsx
// ❌ Bad - Cognitive complexity: 8
function complexFunction(a: number, b: number) {
  if (a > 0) {
    if (b > 0) {
      if (a > b) {
        return a * b
      } else {
        return a + b
      }
    }
  }
  return 0
}

// ✅ Good - Cognitive complexity: 2
function simpleFunction(a: number, b: number) {
  if (a <= 0 || b <= 0) return 0
  return a > b ? a * b : a + b
}
```

### Security Analysis

**Common Vulnerabilities Detected:**
- XSS injection points
- SQL injection risks
- Command injection
- Unsafe regex
- Insecure random numbers

**Example:**
```tsx
// ❌ Bad - Potential XSS
function UnsafeComponent({ html }: { html: string }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />
}

// ✅ Good - Safe by default
function SafeComponent({ text }: { text: string }) {
  return <div>{text}</div>
}
```

### Performance Analysis

**Anti-patterns Detected:**
- Inline object/array creation
- Inline function creation
- Missing React.memo
- Unnecessary re-renders

**Example:**
```tsx
// ❌ Bad - Creates new object every render
<Button style={{ padding: '10px' }}>Click</Button>

// ✅ Good - Reference stable object
const buttonStyle = { padding: '10px' }
<Button style={buttonStyle}>Click</Button>

// ✅ Even better - Use Tailwind
<Button className="p-2.5">Click</Button>
```

## 📝 Code Style

### Prettier Configuration

```json
{
  "semi": false,
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "trailingComma": "es5",
  "arrowParens": "avoid"
}
```

**Enforced Automatically:**
- No semicolons
- Single quotes
- 100 char line length
- 2-space indentation
- ES5 trailing commas

### Naming Conventions

**Components:**
```tsx
// PascalCase for components
export function Button() { }
export const Card = () => { }
```

**Functions:**
```tsx
// camelCase for functions
function handleClick() { }
const processData = () => { }
```

**Constants:**
```tsx
// UPPER_SNAKE_CASE for constants
const MAX_RETRIES = 3
const API_BASE_URL = 'https://api.example.com'
```

**Types/Interfaces:**
```tsx
// PascalCase with descriptive names
interface ButtonProps { }
type VariantType = 'default' | 'destructive'
```

### File Organization

**Co-location:**
```
Button/
├── Button.tsx          # Implementation
├── Button.test.tsx     # Tests
├── Button.stories.tsx  # Stories
└── index.ts           # Public API
```

**Import Order:**
```tsx
// 1. External dependencies
import * as React from 'react'
import { cva } from 'class-variance-authority'

// 2. Internal absolute imports
import { cn } from '@/shared/lib/utils'

// 3. Internal relative imports
import { buttonVariants } from './variants'

// 4. Types
import type { ButtonProps } from './types'

// 5. Styles (if any)
import './styles.css'
```

## 🧪 Testing Standards

### Test Coverage Requirements

**Minimum Coverage:**
- Statements: 80%
- Branches: 75%
- Functions: 80%
- Lines: 80%

### Test Categories

**1. Unit Tests**
```tsx
describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('handles clicks', async () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Click</Button>)

    await userEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('applies variants correctly', () => {
    render(<Button variant="destructive">Delete</Button>)
    expect(screen.getByRole('button')).toHaveClass('bg-red-600')
  })
})
```

**2. Accessibility Tests**
```tsx
it('is accessible', async () => {
  const { container } = render(<Button>Click me</Button>)

  // Automatically checked by jest-dom
  expect(screen.getByRole('button')).toBeInTheDocument()

  // Manual checks if needed
  const results = await axe(container)
  expect(results).toHaveNoViolations()
})
```

**3. Visual Regression Tests**
- Storybook + Chromatic
- Automatic on PR
- Prevents UI regressions

## 🎨 Component Quality Standards

### Required Elements

Every component must have:

1. **TypeScript Types**
```tsx
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}
```

2. **forwardRef Support**
```tsx
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (props, ref) => <button ref={ref} {...props} />
)
```

3. **Display Name**
```tsx
Button.displayName = "Button"
```

4. **Default Props**
```tsx
const buttonVariants = cva("base", {
  defaultVariants: {
    variant: "default",
    size: "default",
  },
})
```

5. **Documentation**
```tsx
/**
 * Button component with multiple variants
 *
 * @example
 * <Button variant="default">Click me</Button>
 */
```

### Performance Requirements

- No inline object/array props
- Memoize expensive calculations
- Use React.memo for pure components
- Avoid unnecessary re-renders
- Bundle size < 10KB per component

## 🚀 Continuous Integration

### Pre-commit (Husky)

**Runs automatically:**
```bash
npx lint-staged
```

**Checks:**
- ESLint on changed files
- Prettier formatting
- TypeScript compilation

### Pre-push (Husky)

**Runs before push:**
```bash
npm run typecheck
npm run test -- --run
```

**Prevents:**
- Type errors in codebase
- Broken tests reaching remote

### CI Pipeline (GitHub Actions)

**On every PR:**
1. Lint (ESLint)
2. Format check (Prettier)
3. Type check (TypeScript)
4. Unit tests (Vitest)
5. Build (Vite)
6. Storybook build
7. Visual regression (Chromatic)

**Result:** 🟢 All checks must pass to merge

## 📈 Quality Metrics Dashboard

Track these metrics:

### Code Quality
- ESLint errors: 0
- TypeScript errors: 0
- Test coverage: > 80%
- Cognitive complexity: < 15

### Performance
- Bundle size: < 500KB
- Largest chunk: < 150KB
- Time to interactive: < 3s
- First paint: < 1s

### Accessibility
- WCAG Level: AA
- Color contrast: 4.5:1
- Keyboard navigation: 100%
- Screen reader: Compatible

## 🎓 Best Practices

### 1. Write Testable Code

```tsx
// ❌ Bad - Hard to test
function MyComponent() {
  const data = fetchData() // Side effect in component
  return <div>{data}</div>
}

// ✅ Good - Easy to test
function MyComponent({ data }: { data: string }) {
  return <div>{data}</div>
}
```

### 2. Keep It Simple

```tsx
// ❌ Bad - Too complex
function processUser(user: User) {
  if (user.active) {
    if (user.verified) {
      if (user.premium) {
        return 'premium-active'
      } else {
        return 'free-active'
      }
    }
  }
  return 'inactive'
}

// ✅ Good - Simple & clear
function processUser(user: User) {
  if (!user.active) return 'inactive'
  if (!user.verified) return 'unverified'
  return user.premium ? 'premium-active' : 'free-active'
}
```

### 3. Type Everything

```tsx
// ❌ Bad
function add(a, b) {
  return a + b
}

// ✅ Good
function add(a: number, b: number): number {
  return a + b
}
```

### 4. Document Complex Logic

```tsx
// ✅ Good - Complex logic explained
/**
 * Calculates the discount based on user tier and purchase amount
 *
 * @param amount - Purchase amount in cents
 * @param tier - User tier ('basic' | 'premium' | 'enterprise')
 * @returns Discount percentage (0-100)
 */
function calculateDiscount(amount: number, tier: UserTier): number {
  // Enterprise users get 20% off all purchases
  if (tier === 'enterprise') return 20

  // Premium users get 10% off purchases over $100
  if (tier === 'premium' && amount > 10000) return 10

  // Basic users get 5% off purchases over $200
  if (tier === 'basic' && amount > 20000) return 5

  return 0
}
```

## 🔧 Tools

```bash
# Run all quality checks
npm run validate

# Individual checks
npm run lint
npm run typecheck
npm run test:coverage
npm run format:check

# Fix issues
npm run lint:fix
npm run format
```

## 📚 Resources

- [ESLint Rules](https://eslint.org/docs/rules/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [SonarJS Rules](https://github.com/SonarSource/eslint-plugin-sonarjs)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)

---

**Quality is not an act, it is a habit! 🏆**
