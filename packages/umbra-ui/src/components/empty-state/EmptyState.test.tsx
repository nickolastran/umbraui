import { render, screen } from '@testing-library/react';
import { expectNoA11yViolations } from '../../test/axe';
import { Button } from '../button/Button';
import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('renders the title at the chosen level with its description and actions', async () => {
    const { container } = render(
      <EmptyState titleAs="h2" title="No deployments" description="Push a commit to create one." icon={<svg />}>
        <Button>Import project</Button>
      </EmptyState>,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'No deployments' })).toBeInTheDocument();
    expect(screen.getByText('Push a commit to create one.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Import project' })).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });
});
