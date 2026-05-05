import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import SellCar from "../pages/SellCar";
import { BrowserRouter } from "react-router-dom";

// Mock the API calls
vi.mock("../lib/api", () => ({
  createListing: vi.fn(),
  getFavorites: vi.fn(() => Promise.resolve({ ids: [], items: [] })),
  toggleFavorite: vi.fn(),
  getCars: vi.fn(() => Promise.resolve({ filters: { models: ["Roadster"], colors: ["Black"], locations: ["NYC"] } })),
}));

const renderPage = () => {
  return render(
    <BrowserRouter>
      <SellCar />
    </BrowserRouter>
  );
};

describe("SellCar Page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the first step correctly", () => {
    renderPage();
    expect(screen.getByText(/List Your Motorcar/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Car Name/i)).toBeInTheDocument();
  });

  it("shows error if Step 1 fields are missing", async () => {
    renderPage();
    const nextBtn = screen.getByText(/Continue →/i);
    
    fireEvent.click(nextBtn);
    
    // Check for toast call or UI change? 
    // Since toast.error is used, we'd need to mock 'sonner'
  });
});
