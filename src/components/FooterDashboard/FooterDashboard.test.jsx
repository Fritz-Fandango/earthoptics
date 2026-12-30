import { render, screen } from '@testing-library/react';
import FooterDashboard from './FooterDashboard';
import { createMuiTheme, ThemeProvider } from '@material-ui/core/styles';

const theme = createMuiTheme();

describe('FooterDashboard Component', () => {
  const renderFooter = () => {
    return render(
      <ThemeProvider theme={theme}>
        <FooterDashboard />
      </ThemeProvider>
    );
  };

  test('renders footer without crashing', () => {
    renderFooter();
    expect(screen.getByText(/Copyright ©/)).toBeInTheDocument();
  });

  test('renders Copyright component', () => {
    renderFooter();
    expect(screen.getByRole('link', { name: 'EarthOptics' })).toHaveAttribute(
      'href',
      'https://earthoptics.com/'
    );
  });

  test('renders Box with padding', () => {
    const { container } = renderFooter();
    const box = container.querySelector('div');
    expect(box).toBeInTheDocument();
  });
});
