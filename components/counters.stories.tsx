import type { Meta, StoryObj } from '@storybook/react-vite';
import Counters from './counters';

const meta: Meta<typeof Counters> = {
  title: 'Components/Counters',
  component: Counters,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof Counters>;

export const Default: Story = {};

export const MultipleInstances: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Counters />
      <Counters />
      <Counters />
    </div>
  ),
};
