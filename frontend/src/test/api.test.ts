import { describe, it, expect, vi, beforeEach, Mock } from "vitest";
import { getCars, login } from "../lib/api";

describe("API Wrapper", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  it("getCars should call fetch with correct URL", async () => {
    const mockRes = {
      ok: true,
      status: 200,
      json: async () => ({ items: [], filters: { models: [], colors: [], locations: [] } }),
    };
    (fetch as Mock).mockResolvedValue(mockRes);

    await getCars({ q: "test" });

    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining("/cars?q=test"),
      expect.any(Object)
    );
  });

  it("login should throw error on failed request", async () => {
    const mockRes = {
      ok: false,
      status: 401,
      json: async () => ({ message: "Invalid credentials" }),
    };
    (fetch as Mock).mockResolvedValue(mockRes);

    await expect(login("user", "pass")).rejects.toThrow("Invalid credentials");
  });
});
