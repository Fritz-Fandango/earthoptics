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

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({ json: async () => [...mockGeo.coordinates] }))
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

// Waits for the table data so no state update lands after a test ends
const renderApp = async () => {
  const view = render(<App />);
  await screen.findAllByText(/^\(42\./);
  return view;
};

describe("App Component", () => {
  test("renders without crashing", async () => {
    await renderApp();
  });

  test("renders dashboard title in header", async () => {
    await renderApp();
    const dashboardTitle = screen.getByText(/EarthOptics Dashboard/i);
    expect(dashboardTitle).toBeInTheDocument();
  });

  test("applies theme provider", async () => {
    const { container } = await renderApp();
    expect(container.firstChild).toBeInTheDocument();
  });

  test("renders main Dashboard component", async () => {
    await renderApp();
    // Dashboard contains specific components
    const markers = screen.getAllByLabelText(/data point/i);
    expect(markers).toHaveLength(mockGeo.coordinates.length);
  });
});
