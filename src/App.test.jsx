import { render, screen } from "@testing-library/react";
import App from "./App";
import mockGeo from "./data/mockGeo.json";

// jsdom has no WebGL, so the real map cannot render
vi.mock("react-map-gl", () => ({
  default: ({ children }) => <div>{children}</div>,
  Marker: ({ children }) => <div>{children}</div>,
  Popup: ({ children }) => <div>{children}</div>,
  NavigationControl: () => <div />,
}));

describe("App Component", () => {
  test("renders without crashing", () => {
    render(<App />);
  });

  test("renders dashboard title in header", () => {
    render(<App />);
    const dashboardTitle = screen.getByText(/EarthOptics Dashboard/i);
    expect(dashboardTitle).toBeInTheDocument();
  });

  test("applies theme provider", () => {
    const { container } = render(<App />);
    expect(container.firstChild).toBeInTheDocument();
  });

  test("renders main Dashboard component", () => {
    render(<App />);
    // Dashboard contains specific components
    const markers = screen.getAllByLabelText(/data point/i);
    expect(markers).toHaveLength(mockGeo.coordinates.length);
  });
});
