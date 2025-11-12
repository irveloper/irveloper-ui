/**
 * Shared Constants
 *
 * Following DRY principle: Define constants once, use everywhere.
 * These are application-wide constants with no business logic.
 */

export const APP_NAME = 'Ground Transportation Design System'
export const APP_VERSION = '1.0.0'

// Breakpoints (matching Tailwind)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const

// Animation durations (ms)
export const ANIMATION = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const

// Z-index scale
export const Z_INDEX = {
  base: 0,
  dropdown: 10,
  modal: 20,
  popover: 30,
  tooltip: 40,
  toast: 50,
} as const
