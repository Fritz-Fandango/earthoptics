import { render, screen } from '@testing-library/react';
import NavigationList from './NavigationList';
import { createMuiTheme, ThemeProvider } from '@material-ui/core/styles';

const theme = createMuiTheme();

const mockClasses = {
  root: 'root',
  primColor: 'primColor'
};

describe('NavigationList Component', () => {
  const renderNavigationList = () => {
    return render(
      <ThemeProvider theme={theme}>
        <NavigationList classes={mockClasses} />
      </ThemeProvider>
    );
  };

  test('renders navigation list', () => {
    renderNavigationList();
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });

  test('renders all navigation items', () => {
    renderNavigationList();
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Tilling')).toBeInTheDocument();
    expect(screen.getByText('Compaction')).toBeInTheDocument();
    expect(screen.getByText('Reports')).toBeInTheDocument();
    expect(screen.getByText('Soil Health Insights')).toBeInTheDocument();
  });

  test('renders list items as buttons', () => {
    renderNavigationList();
    expect(screen.getAllByRole('button')).toHaveLength(5);
  });

  test('navigation items are clickable', () => {
    renderNavigationList();
    const dashboardItem = screen.getByRole('button', { name: 'Dashboard' });
    expect(dashboardItem).toBeEnabled();
    expect(dashboardItem).toHaveAttribute('tabindex', '0');
  });

  test('renders icons for each navigation item', () => {
    const { container } = renderNavigationList();
    const icons = container.querySelectorAll('[class*="MuiSvgIcon"]');
    expect(icons.length).toBeGreaterThan(0);
  });

  test('applies primary color class', () => {
    const { container } = renderNavigationList();
    const rootDiv = container.querySelector('.primColor');
    expect(rootDiv).toBeInTheDocument();
  });

  test('renders Material-UI List component', () => {
    renderNavigationList();
    expect(screen.getByRole('list')).toBeInTheDocument();
  });
});
