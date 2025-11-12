/**
 * Shared Library - Public API
 *
 * Feature-Sliced Design: This is the public API for shared utilities.
 * All utilities should be imported through this file.
 */

// Utilities
export { cn } from './utils'

// Performance utilities
export {
  debounce,
  throttle,
  memoize,
  useDebounce,
  useThrottle,
  useIntersectionObserver,
  useMediaQuery,
  useEventListener,
  perf,
} from './performance'

// Test utilities (only for testing)
export * from './test/setup'
