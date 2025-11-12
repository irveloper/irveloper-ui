# Performance Guide

## 🚀 Performance Optimizations

This design system is built with **performance as a first-class citizen**. Every component and utility follows React performance best practices.

## ⚡ Core Optimizations

### 1. **Build Optimizations**

#### Code Splitting
```typescript
// Manual chunks for better caching
manualChunks: {
  'react-vendor': ['react', 'react-dom'],
  'radix-vendor': [...],
  'utils': ['clsx', 'tailwind-merge', 'class-variance-authority'],
}
```

**Benefits:**
- Separate vendor bundles
- Better browser caching
- Parallel downloads
- Smaller initial bundle

#### Compression
- **Gzip** compression enabled
- **Brotli** compression enabled
- Typical reduction: 70-80%

#### Minification
- **Terser** minification
- `drop_console` in production
- `drop_debugger` enabled
- Dead code elimination

### 2. **Component Optimizations**

#### React.forwardRef
All components support refs for DOM access without re-renders:

```tsx
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, ...props }, ref) => {
    return <button ref={ref} {...props} />
  }
)
```

#### No Inline Objects/Arrays
Components avoid inline object/array creation:

```tsx
// ❌ Bad - Creates new object every render
<Component style={{ color: 'red' }} />

// ✅ Good - Reference stable object
const styles = { color: 'red' }
<Component style={styles} />
```

#### CVA for Variants
Class Variance Authority (CVA) provides efficient className computation:

```tsx
const buttonVariants = cva("base", {
  variants: {
    variant: {
      default: "...",
      destructive: "..."
    }
  }
})

// Efficiently computes className once
<Button variant="default" />
```

### 3. **Performance Utilities**

#### Debounce
Delays execution until after wait time:

```tsx
import { debounce } from '@/shared/lib'

const debouncedSearch = debounce((query: string) => {
  // API call
  searchAPI(query)
}, 300)

<Input onChange={(e) => debouncedSearch(e.target.value)} />
```

**Use cases:**
- Search inputs
- Auto-save
- Window resize handlers

#### Throttle
Limits execution frequency:

```tsx
import { throttle } from '@/shared/lib'

const throttledScroll = throttle(() => {
  // Heavy computation
  updateScrollPosition()
}, 100)

useEventListener('scroll', throttledScroll)
```

**Use cases:**
- Scroll handlers
- Mouse move handlers
- Continuous events

#### Memoization
Caches expensive computations:

```tsx
import { memoize } from '@/shared/lib'

const expensiveCalc = memoize((n: number) => {
  // Heavy computation
  return fibonacci(n)
})

// First call: computes
const result1 = expensiveCalc(40)

// Second call: cached
const result2 = expensiveCalc(40) // Instant!
```

### 4. **Performance Hooks**

#### useDebounce
Debounces a value:

```tsx
import { useDebounce } from '@/shared/lib'

function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState('')
  const debouncedSearchTerm = useDebounce(searchTerm, 500)

  useEffect(() => {
    if (debouncedSearchTerm) {
      // API call only after 500ms of no typing
      searchAPI(debouncedSearchTerm)
    }
  }, [debouncedSearchTerm])

  return <Input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
}
```

#### useThrottle
Throttles a value:

```tsx
import { useThrottle } from '@/shared/lib'

function ScrollComponent() {
  const [scrollY, setScrollY] = useState(0)
  const throttledScrollY = useThrottle(scrollY, 100)

  useEventListener('scroll', () => setScrollY(window.scrollY))

  // Only updates every 100ms
  return <div>Scroll position: {throttledScrollY}</div>
}
```

#### useIntersectionObserver
Lazy loading and visibility detection:

```tsx
import { useIntersectionObserver } from '@/shared/lib'

function LazyImage({ src }: { src: string }) {
  const [ref, isVisible] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '100px'
  })

  return (
    <div ref={ref}>
      {isVisible ? (
        <img src={src} alt="Lazy loaded" />
      ) : (
        <Skeleton className="h-64 w-full" />
      )}
    </div>
  )
}
```

**Use cases:**
- Image lazy loading
- Infinite scroll
- Analytics tracking
- Animation triggers

#### useMediaQuery
Responsive design without re-renders:

```tsx
import { useMediaQuery } from '@/shared/lib'

function ResponsiveComponent() {
  const isMobile = useMediaQuery('(max-width: 768px)')
  const isTablet = useMediaQuery('(min-width: 769px) and (max-width: 1024px)')
  const isDesktop = useMediaQuery('(min-width: 1025px)')

  return (
    <div>
      {isMobile && <MobileView />}
      {isTablet && <TabletView />}
      {isDesktop && <DesktopView />}
    </div>
  )
}
```

#### useEventListener
Safe event listener management:

```tsx
import { useEventListener } from '@/shared/lib'

function KeyboardShortcuts() {
  useEventListener('keydown', (event) => {
    if (event.key === 'k' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault()
      openCommandPalette()
    }
  })

  return <div>Press Cmd+K to open</div>
}
```

### 5. **Performance Measurement**

#### Built-in Utilities

```tsx
import { perf } from '@/shared/lib'

// Measure function execution
const optimizedFunction = perf.measure('myFunction', (data) => {
  // Heavy computation
  return processData(data)
})

// Mark milestones
perf.mark('start-render')
// ... rendering logic
perf.mark('end-render')
perf.measureBetween('render-time', 'start-render', 'end-render')
```

#### React Profiler
Use React DevTools Profiler to identify bottlenecks:

```tsx
import { Profiler } from 'react'

function onRenderCallback(
  id: string,
  phase: "mount" | "update",
  actualDuration: number
) {
  console.log(`${id} (${phase}) took ${actualDuration}ms`)
}

<Profiler id="MyComponent" onRender={onRenderCallback}>
  <MyComponent />
</Profiler>
```

## 📊 Bundle Analysis

### Analyze Bundle Size

```bash
# Open visual bundle analyzer
npm run analyze

# Detailed analysis
npm run analyze:bundle
```

### What to Look For

1. **Large dependencies** - Consider alternatives
2. **Duplicate code** - Improve code splitting
3. **Unused exports** - Enable tree shaking
4. **CSS duplication** - Consolidate styles

### Target Sizes

- **Initial JS**: < 200KB (gzipped)
- **Total JS**: < 500KB (gzipped)
- **CSS**: < 50KB (gzipped)
- **Largest chunk**: < 150KB (gzipped)

## 🎯 Performance Checklist

### Component Development

- [ ] Use `React.forwardRef` for ref support
- [ ] Avoid inline object/array props
- [ ] Use CVA for variant management
- [ ] Memoize expensive computations
- [ ] Use proper TypeScript types
- [ ] Test with React Profiler

### State Management

- [ ] Keep state as local as possible
- [ ] Use `useCallback` for callback props
- [ ] Use `useMemo` for expensive calculations
- [ ] Avoid unnecessary re-renders

### Event Handlers

- [ ] Debounce text inputs (300-500ms)
- [ ] Throttle scroll/resize handlers (100ms)
- [ ] Use `useEventListener` for cleanup
- [ ] Remove listeners on unmount

### Images & Assets

- [ ] Use `useIntersectionObserver` for lazy loading
- [ ] Optimize images (WebP, compression)
- [ ] Provide width/height to prevent layout shift
- [ ] Use `loading="lazy"` attribute

### Code Splitting

- [ ] Split routes with `React.lazy`
- [ ] Split heavy components
- [ ] Prefetch critical chunks
- [ ] Lazy load modals/dialogs

## 🚦 Performance Metrics

### Core Web Vitals

Target these metrics:

1. **LCP (Largest Contentful Paint)**: < 2.5s
2. **FID (First Input Delay)**: < 100ms
3. **CLS (Cumulative Layout Shift)**: < 0.1

### Bundle Size Targets

- **First Load JS**: < 200KB
- **Total JS**: < 500KB
- **CSS**: < 50KB
- **Components**: < 10KB each

### Runtime Performance

- **Component Render**: < 16ms (60fps)
- **Event Handler**: < 100ms
- **API Response**: < 1s

## 🔧 Advanced Optimizations

### 1. **Dynamic Imports**

```tsx
import { lazy, Suspense } from 'react'
import { Skeleton } from '@/shared/ui'

const HeavyComponent = lazy(() => import('./HeavyComponent'))

function App() {
  return (
    <Suspense fallback={<Skeleton className="h-64 w-full" />}>
      <HeavyComponent />
    </Suspense>
  )
}
```

### 2. **Virtual Scrolling**

For long lists (use react-window or react-virtual):

```tsx
import { useVirtual } from '@tanstack/react-virtual'

function VirtualList({ items }: { items: Item[] }) {
  const parentRef = useRef<HTMLDivElement>(null)

  const rowVirtualizer = useVirtual({
    size: items.length,
    parentRef,
    estimateSize: useCallback(() => 35, []),
  })

  return (
    <div ref={parentRef} className="h-[400px] overflow-auto">
      <div
        style={{
          height: `${rowVirtualizer.totalSize}px`,
          position: 'relative',
        }}
      >
        {rowVirtualizer.virtualItems.map((virtualRow) => (
          <div
            key={virtualRow.index}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: `${virtualRow.size}px`,
              transform: `translateY(${virtualRow.start}px)`,
            }}
          >
            {items[virtualRow.index].name}
          </div>
        ))}
      </div>
    </div>
  )
}
```

### 3. **Web Workers**

For heavy computations:

```tsx
// worker.ts
self.addEventListener('message', (e) => {
  const result = heavyComputation(e.data)
  self.postMessage(result)
})

// Component.tsx
const worker = new Worker(new URL('./worker.ts', import.meta.url))

worker.postMessage(data)
worker.onmessage = (e) => setResult(e.data)
```

## 📈 Monitoring

### Development

```bash
# Performance analysis
npm run analyze

# Lighthouse in dev
npx lighthouse http://localhost:5173
```

### Production

Use these tools:
- **Google Lighthouse** - Overall performance score
- **WebPageTest** - Detailed waterfall analysis
- **Chrome DevTools** - Runtime performance
- **React DevTools Profiler** - Component analysis

## 🎓 Best Practices

1. **Measure first** - Don't optimize prematurely
2. **Profile regularly** - Use React DevTools Profiler
3. **Test on real devices** - Desktop + Mobile
4. **Monitor in production** - Track Core Web Vitals
5. **Set performance budgets** - Enforce in CI
6. **Document trade-offs** - Comment optimization decisions

## 📚 Resources

- [React Performance](https://react.dev/learn/render-and-commit)
- [Web Vitals](https://web.dev/vitals/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [Bundle Buddy](https://bundle-buddy.com/)

---

**Performance is a feature! Keep it fast! ⚡**
