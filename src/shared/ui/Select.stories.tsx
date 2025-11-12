import type { Meta, StoryObj } from '@storybook/react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from './Select'

const meta = {
  title: 'Shared/UI/Select',
  component: Select,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="orange">Orange</SelectItem>
        <SelectItem value="grape">Grape</SelectItem>
      </SelectContent>
    </Select>
  ),
}

export const WithGroups: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-[280px]">
        <SelectValue placeholder="Select a vehicle" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Sedans</SelectLabel>
          <SelectItem value="camry">Toyota Camry</SelectItem>
          <SelectItem value="accord">Honda Accord</SelectItem>
          <SelectItem value="model3">Tesla Model 3</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>SUVs</SelectLabel>
          <SelectItem value="rav4">Toyota RAV4</SelectItem>
          <SelectItem value="crv">Honda CR-V</SelectItem>
          <SelectItem value="modely">Tesla Model Y</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>Vans</SelectLabel>
          <SelectItem value="sienna">Toyota Sienna</SelectItem>
          <SelectItem value="odyssey">Honda Odyssey</SelectItem>
          <SelectItem value="pacifica">Chrysler Pacifica</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Select disabled>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Disabled select" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="item">Item</SelectItem>
      </SelectContent>
    </Select>
  ),
}
