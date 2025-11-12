import { HomePage } from '@/pages/home'

/**
 * App layer - Application composition
 *
 * Following Feature-Sliced Design (FSD), this is the top layer
 * that composes pages and provides global context/providers.
 */
export function App() {
  return (
    <div className="min-h-screen bg-background">
      <HomePage />
    </div>
  )
}
