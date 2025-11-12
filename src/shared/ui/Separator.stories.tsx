import type { Meta, StoryObj } from '@storybook/react'
import { Separator } from './Separator'

const meta = {
  title: 'Shared/UI/Separator',
  component: Separator,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
    decorative: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

export const Horizontal: Story = {
  render: () => (
    <div className="w-[300px] space-y-4">
      <div>
        <h4 className="text-sm font-medium leading-none">Section 1</h4>
        <p className="text-sm text-muted-foreground mt-2">
          Content above the separator
        </p>
      </div>
      <Separator />
      <div>
        <h4 className="text-sm font-medium leading-none">Section 2</h4>
        <p className="text-sm text-muted-foreground mt-2">
          Content below the separator
        </p>
      </div>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="flex h-20 items-center space-x-4">
      <div className="space-y-1">
        <h4 className="text-sm font-medium">Left</h4>
        <p className="text-sm text-muted-foreground">Content</p>
      </div>
      <Separator orientation="vertical" />
      <div className="space-y-1">
        <h4 className="text-sm font-medium">Right</h4>
        <p className="text-sm text-muted-foreground">Content</p>
      </div>
    </div>
  ),
}

export const InMenu: Story = {
  render: () => (
    <div className="w-[200px] rounded-md border p-4">
      <div className="space-y-1">
        <p className="text-sm font-medium">Menu Item 1</p>
        <p className="text-xs text-muted-foreground">Description</p>
      </div>
      <Separator className="my-4" />
      <div className="space-y-1">
        <p className="text-sm font-medium">Menu Item 2</p>
        <p className="text-xs text-muted-foreground">Description</p>
      </div>
      <Separator className="my-4" />
      <div className="space-y-1">
        <p className="text-sm font-medium">Menu Item 3</p>
        <p className="text-xs text-muted-foreground">Description</p>
      </div>
    </div>
  ),
}
