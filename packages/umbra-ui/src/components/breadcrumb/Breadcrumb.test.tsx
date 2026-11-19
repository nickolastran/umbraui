import { render, screen } from '@testing-library/react';
import { expectNoA11yViolations } from '../../test/axe';
import { Breadcrumb, BreadcrumbItem } from './Breadcrumb';

describe('Breadcrumb', () => {
  it('renders a labelled list of links with the current page marked', async () => {
    const { container } = render(
      <Breadcrumb>
        <BreadcrumbItem href="/">Home</BreadcrumbItem>
        <BreadcrumbItem asChild><a href="/docs">Docs</a></BreadcrumbItem>
        <BreadcrumbItem current>Theming</BreadcrumbItem>
      </Breadcrumb>,
    );
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveClass('umbra-breadcrumb__link');
    expect(screen.queryByRole('link', { name: 'Theming' })).not.toBeInTheDocument();
    expect(screen.getByText('Theming')).toHaveAttribute('aria-current', 'page');
    await expectNoA11yViolations(container);
  });
});
