/**
 * Shared Types
 *
 * Common TypeScript types used across the application.
 * Following SOLID: Interface Segregation - Keep types focused and minimal.
 */

// Utility types
export type Nullable<T> = T | null
export type Optional<T> = T | undefined
export type Maybe<T> = T | null | undefined

// Component helper types
export type PropsWithClassName<P = {}> = P & {
  className?: string
}

export type PropsWithChildren<P = {}> = P & {
  children?: React.ReactNode
}

// Status types (semantic)
export type Status = 'idle' | 'loading' | 'success' | 'error'

// Size variants (consistent across components)
export type Size = 'sm' | 'default' | 'lg'

// Common variant type
export type Variant = 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost'
