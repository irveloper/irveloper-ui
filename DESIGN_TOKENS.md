# Design Tokens

Design tokens are the single source of truth for design decisions in our system. They follow the DRY principle - define once, use everywhere.

## Philosophy

> "Design tokens are the visual design atoms of the design system — specifically, they are named entities that store visual design attributes."
>
> — Salesforce Lightning Design System

## Architecture

```
tokens/                     # Source of truth (JSON)
  ├── color/
  ├── typography/
  ├── spacing/
  ├── shadow/
  └── radius/
        ↓
  Style Dictionary          # Build process
        ↓
build/                      # Generated outputs
  ├── css/variables.css     # CSS Custom Properties
  ├── js/tokens.js          # JavaScript/TypeScript
  └── json/tokens.json      # JSON format
        ↓
  Usage in Components       # Consumed by design system
```

## Token Categories

### Colors

Semantic color system with brand, neutral, and status colors.

#### Brand Colors

```json
{
  "color": {
    "brand": {
      "primary": "#3b82f6",    // Main brand color
      "secondary": "#8b5cf6",   // Secondary brand color
      "accent": "#06b6d4"       // Accent/highlight color
    }
  }
}
```

Usage:
```tsx
<Button className="bg-brand-primary">Primary Action</Button>
```

#### Neutral Scale

11-step neutral scale for text, backgrounds, and borders:

```json
{
  "color": {
    "neutral": {
      "50": "#fafafa",   // Lightest
      "100": "#f5f5f5",
      "200": "#e5e5e5",
      "300": "#d4d4d4",
      "400": "#a3a3a3",
      "500": "#737373",  // Mid-point
      "600": "#525252",
      "700": "#404040",
      "800": "#262626",
      "900": "#171717",
      "950": "#0a0a0a"   // Darkest
    }
  }
}
```

#### Semantic Colors

Status and feedback colors:

```json
{
  "color": {
    "semantic": {
      "success": "#22c55e",  // Positive actions
      "warning": "#f59e0b",  // Caution states
      "error": "#ef4444",    // Error states
      "info": "#3b82f6"      // Informational
    }
  }
}
```

Usage:
```tsx
<Badge variant="success">Completed</Badge>
<Badge variant="error">Failed</Badge>
```

### Typography

Font families, sizes, weights, and spacing.

#### Font Families

```json
{
  "typography": {
    "fontFamily": {
      "sans": "Inter, system-ui, sans-serif",
      "mono": "'JetBrains Mono', monospace"
    }
  }
}
```

#### Font Sizes

Type scale from XS (12px) to 5XL (48px):

```json
{
  "typography": {
    "fontSize": {
      "xs": "0.75rem",    // 12px
      "sm": "0.875rem",   // 14px
      "base": "1rem",     // 16px (default)
      "lg": "1.125rem",   // 18px
      "xl": "1.25rem",    // 20px
      "2xl": "1.5rem",    // 24px
      "3xl": "1.875rem",  // 30px
      "4xl": "2.25rem",   // 36px
      "5xl": "3rem"       // 48px
    }
  }
}
```

#### Font Weights

```json
{
  "typography": {
    "fontWeight": {
      "light": "300",
      "normal": "400",
      "medium": "500",
      "semibold": "600",
      "bold": "700"
    }
  }
}
```

#### Line Heights

```json
{
  "typography": {
    "lineHeight": {
      "tight": "1.25",   // 125%
      "normal": "1.5",   // 150% (default)
      "relaxed": "1.75"  // 175%
    }
  }
}
```

### Spacing

8-point grid system for consistent spacing:

```json
{
  "spacing": {
    "0": "0",           // 0px
    "1": "0.25rem",     // 4px
    "2": "0.5rem",      // 8px
    "3": "0.75rem",     // 12px
    "4": "1rem",        // 16px
    "5": "1.25rem",     // 20px
    "6": "1.5rem",      // 24px
    "8": "2rem",        // 32px
    "10": "2.5rem",     // 40px
    "12": "3rem",       // 48px
    "16": "4rem",       // 64px
    "20": "5rem",       // 80px
    "24": "6rem"        // 96px
  }
}
```

Usage:
```tsx
<div className="p-4">       {/* padding: 16px */}
<div className="gap-6">     {/* gap: 24px */}
<div className="mt-8">      {/* margin-top: 32px */}
```

### Shadows

Elevation system with 7 levels:

```json
{
  "shadow": {
    "sm": "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    "base": "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
    "md": "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    "lg": "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    "xl": "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "2xl": "0 25px 50px -12px rgb(0 0 0 / 0.25)",
    "inner": "inset 0 2px 4px 0 rgb(0 0 0 / 0.05)"
  }
}
```

Usage:
```tsx
<Card className="shadow-md">     {/* Medium elevation */}
<Modal className="shadow-2xl">   {/* Highest elevation */}
```

### Border Radius

Consistent rounding scale:

```json
{
  "radius": {
    "none": "0",           // 0px
    "sm": "0.125rem",      // 2px
    "base": "0.25rem",     // 4px (default)
    "md": "0.375rem",      // 6px
    "lg": "0.5rem",        // 8px
    "xl": "0.75rem",       // 12px
    "2xl": "1rem",         // 16px
    "full": "9999px"       // Fully rounded
  }
}
```

Usage:
```tsx
<Button className="rounded-md">    {/* 6px radius */}
<Badge className="rounded-full">   {/* Pill shape */}
```

## Build Process

### Building Tokens

```bash
npm run build:tokens
```

This runs Style Dictionary and generates:

1. **CSS Variables** (`build/css/variables.css`):
```css
:root {
  --color-brand-primary: #3b82f6;
  --spacing-4: 1rem;
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
}
```

2. **JavaScript/TypeScript** (`build/js/tokens.js`):
```javascript
export const colorBrandPrimary = '#3b82f6'
export const spacing4 = '1rem'
export const shadowMd = '0 4px 6px -1px rgb(0 0 0 / 0.1)'
```

3. **JSON** (`build/json/tokens.json`):
```json
{
  "color-brand-primary": "#3b82f6",
  "spacing-4": "1rem"
}
```

## Usage Patterns

### In Tailwind Config

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'brand-primary': 'var(--color-brand-primary)',
        'brand-secondary': 'var(--color-brand-secondary)',
      },
    },
  },
}
```

### In Components

```tsx
// Using Tailwind classes (recommended)
<Button className="bg-brand-primary text-white">
  Click me
</Button>

// Using CSS variables directly
<div style={{
  backgroundColor: 'var(--color-brand-primary)',
  padding: 'var(--spacing-4)',
  borderRadius: 'var(--radius-md)'
}}>
  Content
</div>
```

### In JavaScript/TypeScript

```typescript
import { colorBrandPrimary, spacing4 } from '@/build/js/tokens'

const styles = {
  backgroundColor: colorBrandPrimary,
  padding: spacing4,
}
```

## Adding New Tokens

### 1. Create or Edit Token File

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

### 2. Build Tokens

```bash
npm run build:tokens
```

### 3. Add to Tailwind Config

```javascript
colors: {
  'brand-tertiary': 'var(--color-brand-tertiary)',
}
```

### 4. Use in Components

```tsx
<Button className="bg-brand-tertiary">
  New Color
</Button>
```

## Token Naming Convention

Follow this pattern: `category-group-variant-state`

Examples:
- `color-brand-primary` ✅
- `spacing-4` ✅
- `shadow-md` ✅
- `radius-full` ✅

Avoid:
- `primaryColor` ❌ (not descriptive)
- `color1` ❌ (not semantic)
- `bigPadding` ❌ (subjective)

## Best Practices

### 1. Always Use Tokens

```tsx
// ✅ Good: Using tokens
<div className="bg-brand-primary p-4 rounded-md shadow-lg">

// ❌ Bad: Hard-coded values
<div style={{
  backgroundColor: '#3b82f6',
  padding: '16px',
  borderRadius: '6px'
}}>
```

### 2. Semantic Over Specific

```tsx
// ✅ Good: Semantic names
<Badge variant="success">Completed</Badge>

// ❌ Bad: Color names
<Badge variant="green">Completed</Badge>
```

### 3. Use the Scale

```tsx
// ✅ Good: Standard spacing scale
<div className="gap-4">     {/* 16px */}
<div className="gap-6">     {/* 24px */}

// ❌ Bad: Arbitrary values
<div className="gap-[17px]">
<div className="gap-[25px]">
```

### 4. Consistent Elevation

```tsx
// ✅ Good: Standard shadow scale
<Card className="shadow-sm">      {/* Subtle */}
<Modal className="shadow-lg">     {/* Prominent */}
<Tooltip className="shadow-md">   {/* Medium */}

// ❌ Bad: Custom shadows
<Card style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
```

## Migration Guide

### From Hard-coded Values

```tsx
// Before
<button style={{
  backgroundColor: '#3b82f6',
  padding: '8px 16px',
  borderRadius: '4px',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
}}>

// After
<Button className="bg-brand-primary px-4 py-2 rounded shadow-sm">
```

### From CSS Variables

```css
/* Before */
:root {
  --primary: #3b82f6;
  --spacing: 16px;
}

/* After */
/* Use generated tokens from Style Dictionary */
@import '../build/css/variables.css';
```

## References

- [Style Dictionary Documentation](https://amzn.github.io/style-dictionary/)
- [Design Tokens W3C Spec](https://design-tokens.github.io/community-group/format/)
- [Tailwind CSS Configuration](https://tailwindcss.com/docs/configuration)
