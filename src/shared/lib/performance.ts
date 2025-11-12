/**
 * Performance Utilities
 *
 * Best practices for React performance optimization following SOLID principles.
 */

import { useEffect, useRef, DependencyList } from 'react'

/**
 * Debounce function - Delays execution until after wait time
 *
 * @example
 * const debouncedSearch = debounce((query) => search(query), 300)
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null
      func(...args)
    }

    if (timeout) {
      clearTimeout(timeout)
    }
    timeout = setTimeout(later, wait)
  }
}

/**
 * Throttle function - Limits execution to once per wait time
 *
 * @example
 * const throttledScroll = throttle(() => handleScroll(), 100)
 */
export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  let lastRun: number | null = null

  return function executedFunction(...args: Parameters<T>) {
    if (!lastRun) {
      func(...args)
      lastRun = Date.now()
    } else {
      if (timeout) clearTimeout(timeout)

      timeout = setTimeout(
        () => {
          if (Date.now() - (lastRun as number) >= wait) {
            func(...args)
            lastRun = Date.now()
          }
        },
        wait - (Date.now() - lastRun)
      )
    }
  }
}

/**
 * Memoization utility - Caches function results
 *
 * @example
 * const expensiveCalc = memoize((n: number) => fibonacci(n))
 */
export function memoize<T extends (...args: unknown[]) => unknown>(
  func: T
): T {
  const cache = new Map<string, ReturnType<T>>()

  return ((...args: Parameters<T>) => {
    const key = JSON.stringify(args)

    if (cache.has(key)) {
      return cache.get(key)
    }

    const result = func(...args) as ReturnType<T>
    cache.set(key, result)
    return result
  }) as T
}

/**
 * useDebounce hook - Debounces a value
 *
 * @example
 * const debouncedSearchTerm = useDebounce(searchTerm, 500)
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = React.useState<T>(value)

  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

/**
 * useThrottle hook - Throttles a value
 *
 * @example
 * const throttledScrollY = useThrottle(scrollY, 100)
 */
export function useThrottle<T>(value: T, interval: number): T {
  const [throttledValue, setThrottledValue] = React.useState<T>(value)
  const lastUpdated = React.useRef<number>(Date.now())

  React.useEffect(() => {
    const now = Date.now()

    if (now >= lastUpdated.current + interval) {
      lastUpdated.current = now
      setThrottledValue(value)
    } else {
      const id = setTimeout(() => {
        lastUpdated.current = Date.now()
        setThrottledValue(value)
      }, interval)

      return () => clearTimeout(id)
    }
  }, [value, interval])

  return throttledValue
}

/**
 * useIntersectionObserver hook - Detects element visibility
 * Useful for lazy loading and infinite scroll
 *
 * @example
 * const [ref, isVisible] = useIntersectionObserver({ threshold: 0.5 })
 */
export function useIntersectionObserver(
  options: IntersectionObserverInit = {}
): [(node: Element | null) => void, boolean] {
  const [isIntersecting, setIsIntersecting] = React.useState(false)
  const [node, setNode] = React.useState<Element | null>(null)

  React.useEffect(() => {
    if (!node) return

    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting)
    }, options)

    observer.observe(node)

    return () => {
      observer.disconnect()
    }
  }, [node, options])

  return [setNode, isIntersecting]
}

/**
 * useMediaQuery hook - Responsive design helper
 *
 * @example
 * const isMobile = useMediaQuery('(max-width: 768px)')
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = React.useState(false)

  React.useEffect(() => {
    const media = window.matchMedia(query)
    setMatches(media.matches)

    const listener = (e: MediaQueryListEvent) => setMatches(e.matches)
    media.addEventListener('change', listener)

    return () => media.removeEventListener('change', listener)
  }, [query])

  return matches
}

/**
 * useEventListener hook - Safely adds event listeners
 *
 * @example
 * useEventListener('scroll', handleScroll)
 */
export function useEventListener<K extends keyof WindowEventMap>(
  eventName: K,
  handler: (event: WindowEventMap[K]) => void,
  element: Window | HTMLElement = window,
  options?: boolean | AddEventListenerOptions
): void {
  const savedHandler = useRef(handler)

  useEffect(() => {
    savedHandler.current = handler
  }, [handler])

  useEffect(() => {
    const isSupported = element && element.addEventListener
    if (!isSupported) return

    const eventListener = (event: Event) =>
      savedHandler.current(event as WindowEventMap[K])

    element.addEventListener(eventName, eventListener, options)

    return () => {
      element.removeEventListener(eventName, eventListener, options)
    }
  }, [eventName, element, options])
}

/**
 * Performance measurement utility
 */
export const perf = {
  /**
   * Measure function execution time
   */
  measure: <T extends (...args: unknown[]) => unknown>(
    name: string,
    fn: T
  ): T => {
    return ((...args: Parameters<T>) => {
      const start = performance.now()
      const result = fn(...args)
      const end = performance.now()
      console.log(`[Performance] ${name}: ${(end - start).toFixed(2)}ms`)
      return result
    }) as T
  },

  /**
   * Mark performance milestone
   */
  mark: (name: string): void => {
    performance.mark(name)
  },

  /**
   * Measure between two marks
   */
  measureBetween: (name: string, startMark: string, endMark: string): void => {
    performance.measure(name, startMark, endMark)
    const measure = performance.getEntriesByName(name)[0]
    console.log(`[Performance] ${name}: ${measure.duration.toFixed(2)}ms`)
  },
}

// Add React import at the top
import * as React from 'react'
