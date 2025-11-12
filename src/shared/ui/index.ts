// Feature-Sliced Design: Shared UI Layer
// This is the public API for all shared UI components

export { Button, buttonVariants } from './Button'
export type { ButtonProps } from './Button'

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './Card'
export type { CardProps } from './Card'

export { Input } from './Input'
export type { InputProps } from './Input'

export { Label } from './Label'
export type { LabelProps } from './Label'

export { Badge, badgeVariants } from './Badge'
export type { BadgeProps } from './Badge'

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
} from './Select'

export { Separator } from './Separator'
export type { SeparatorProps } from './Separator'

export { Skeleton } from './Skeleton'
export type { SkeletonProps } from './Skeleton'
