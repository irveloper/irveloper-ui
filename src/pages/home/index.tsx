import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Badge,
  Input,
  Label
} from '@/shared/ui'

/**
 * HomePage - Example page demonstrating the design system
 *
 * Following Feature-Sliced Design (FSD):
 * - Pages compose widgets, features, entities, and shared components
 * - Pages contain no business logic, only composition
 */
export function HomePage() {
  return (
    <div className="container mx-auto py-12 px-4">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">
          Ground Transportation Design System
        </h1>
        <p className="text-xl text-muted-foreground">
          Built with Feature-Sliced Design, Tailwind CSS, and Best Practices
        </p>
        <div className="flex gap-2 justify-center mt-4">
          <Badge>SOLID</Badge>
          <Badge variant="success">DRY</Badge>
          <Badge variant="secondary">FSD</Badge>
          <Badge variant="outline">TypeScript</Badge>
        </div>
      </div>

      {/* Components Showcase */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Buttons Card */}
        <Card>
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
            <CardDescription>Multiple variants and sizes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex flex-wrap gap-2">
              <Button size="sm">Small</Button>
              <Button>Default</Button>
              <Button size="lg">Large</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="default">Default</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="destructive">Delete</Button>
            </div>
          </CardContent>
        </Card>

        {/* Form Card */}
        <Card>
          <CardHeader>
            <CardTitle>Form Elements</CardTitle>
            <CardDescription>Inputs with labels</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Enter your name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="email@example.com" />
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Submit</Button>
          </CardFooter>
        </Card>

        {/* Badges Card */}
        <Card>
          <CardHeader>
            <CardTitle>Badges</CardTitle>
            <CardDescription>Status indicators</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="destructive">Error</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Features Card */}
        <Card className="md:col-span-2 lg:col-span-3">
          <CardHeader>
            <CardTitle>Design System Features</CardTitle>
            <CardDescription>World-class architecture and tooling</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="space-y-2">
                <h3 className="font-semibold text-lg">🏗️ Architecture</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Feature-Sliced Design (FSD)</li>
                  <li>• SOLID Principles</li>
                  <li>• DRY Code Patterns</li>
                  <li>• Atomic Design</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-lg">🛠️ Tech Stack</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• React 19 + TypeScript</li>
                  <li>• Tailwind CSS 4</li>
                  <li>• Radix UI Primitives</li>
                  <li>• Style Dictionary</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-lg">✅ Quality</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Vitest + Testing Library</li>
                  <li>• Storybook 10</li>
                  <li>• Full Type Safety</li>
                  <li>• A11y Built-in</li>
                </ul>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex gap-2">
            <Button>View Storybook</Button>
            <Button variant="outline">Read Docs</Button>
          </CardFooter>
        </Card>
      </div>

      {/* Footer */}
      <div className="text-center mt-12 text-muted-foreground">
        <p>Built with ❤️ following best practices and modern architecture</p>
      </div>
    </div>
  )
}
