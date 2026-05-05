import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import mongoose from "mongoose";
import { app } from "./server.js";
import { User, Car } from "./models.js";

// Use a test database
const TEST_DB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/jjmotors_test";

beforeAll(async () => {
  await mongoose.connect(TEST_DB_URI);
  // Seed minimal test data
  await User.deleteMany({});
  await Car.deleteMany({});
  await new User({
    id: "user-demo-001",
    name: "Test User",
    email: "test@example.com",
    phone: "+1 555-0100",
    password: "demo1234",
    role: "seller",
    location: "Test City",
    bio: "",
    avatar: "https://i.pravatar.cc/120?img=1",
    createdAt: new Date().toISOString(),
    favorites: [],
    purchases: [],
  }).save();
  await new Car({
    id: "car-test-001",
    name: "Test Phantom",
    model: "Mark VIII",
    year: 2024,
    price: 100000,
    location: "Manhattan, NY",
    color: "Black",
    highlight: "Low mileage",
    image: "https://example.com/car.jpg",
    gallery: ["https://example.com/car.jpg"],
    seats: 5,
    mileage: 1000,
    postedAt: "2024-01-01",
    status: "active",
    popularity: 90,
    views: 100,
    ownerId: "user-demo-001",
    seller: {
      name: "Test User",
      phone: "+1 555-0100",
      location: "Manhattan, NY",
      verified: true,
      avatar: "https://i.pravatar.cc/120?img=1",
    },
  }).save();
});

afterAll(async () => {
  await User.deleteMany({});
  await Car.deleteMany({});
  await mongoose.disconnect();
});

describe("Backend API", () => {
  describe("GET /api/health", () => {
    it("should return ok: true", async () => {
      const response = await request(app).get("/api/health");
      expect(response.status).toBe(200);
      expect(response.body).toEqual({ ok: true, service: "art-deco-auto-backend" });
    });
  });

  describe("GET /api/cars", () => {
    it("should return car listings and filters", async () => {
      const response = await request(app).get("/api/cars");
      expect(response.status).toBe(200);
      expect(response.body.items).toBeInstanceOf(Array);
      expect(response.body.items.length).toBeGreaterThanOrEqual(1);
      expect(response.body.filters).toBeDefined();
      expect(response.body.filters.models).toBeInstanceOf(Array);
    });
  });

  describe("GET /api/cars/:id", () => {
    it("should return a single car", async () => {
      const response = await request(app).get("/api/cars/car-test-001");
      expect(response.status).toBe(200);
      expect(response.body.name).toBe("Test Phantom");
    });

    it("should return 404 for unknown car", async () => {
      const response = await request(app).get("/api/cars/car-nonexistent");
      expect(response.status).toBe(404);
    });
  });

  describe("POST /api/auth/login", () => {
    it("should return token and user for valid credentials", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({ identifier: "test@example.com", password: "demo1234" });

      expect(response.status).toBe(200);
      expect(response.body.token).toBeDefined();
      expect(response.body.user.email).toBe("test@example.com");
      // Should not expose password
      expect(response.body.user.password).toBeUndefined();
    });

    it("should return 401 for invalid credentials", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({ identifier: "wrong@example.com", password: "wrong" });

      expect(response.status).toBe(401);
      expect(response.body.message).toBe("Invalid credentials");
    });

    it("should return 400 for missing fields", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({ identifier: "test@example.com" });

      expect(response.status).toBe(400);
      expect(response.body.message).toBe("Validation failed");
    });
  });

  describe("GET /api/me/profile", () => {
    it("should return demo user profile", async () => {
      const response = await request(app).get("/api/me/profile");
      expect(response.status).toBe(200);
      expect(response.body.name).toBe("Test User");
      expect(response.body.password).toBeUndefined();
    });
  });

  describe("GET /api/me/favorites", () => {
    it("should return favorites list", async () => {
      const response = await request(app).get("/api/me/favorites");
      expect(response.status).toBe(200);
      expect(response.body.ids).toBeInstanceOf(Array);
      expect(response.body.items).toBeInstanceOf(Array);
    });
  });
});
