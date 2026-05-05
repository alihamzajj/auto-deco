import cors from "cors";
import express from "express";
import { fileURLToPath } from "node:url";
import { nanoid } from "nanoid";
import { config } from "./config.js";
import { DEMO_USER_ID, safeUser } from "./auth.js";
import { connectDB, User, Car } from "./models.js";
import {
  createListingSchema,
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  updateProfileSchema
} from "./validation.js";

const app = express();

app.use(
  cors({
    origin: config.corsOrigin,
    credentials: false
  })
);
app.use(express.json({ limit: "2mb" }));
import path from "path";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.join(__dirname, "../public")));

// Fallback for React Router
app.get(/^(?!\/api).+/, (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

function parseQueryNumber(value) {
  if (value === undefined || value === null || value === "") return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

function extractFilters(cars) {
  return {
    models: [...new Set(cars.map((c) => c.model))],
    colors: [...new Set(cars.map((c) => c.color))],
    locations: [...new Set(cars.map((c) => c.location))]
  };
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "art-deco-auto-backend" });
});

app.get("/api/cars", async (req, res, next) => {
  try {
    const {
      q = "",
      model = "",
      color = "",
      location = "",
      sort = "latest",
      status = "active"
    } = req.query;
    
    // Build query object
    const query = {};
    if (status !== "all") query.status = status;
    if (model) query.model = { $regex: new RegExp(String(model), "i") };
    if (color) query.color = color;
    if (location) query.location = location;
    
    const minPrice = parseQueryNumber(req.query.minPrice);
    const maxPrice = parseQueryNumber(req.query.maxPrice);
    if (minPrice !== undefined || maxPrice !== undefined) {
      query.price = {};
      if (minPrice !== undefined) query.price.$gte = minPrice;
      if (maxPrice !== undefined) query.price.$lte = maxPrice;
    }

    if (q) {
      query.$or = [
        { name: { $regex: new RegExp(String(q), "i") } },
        { model: { $regex: new RegExp(String(q), "i") } },
        { color: { $regex: new RegExp(String(q), "i") } },
        { location: { $regex: new RegExp(String(q), "i") } }
      ];
    }

    // Sort definition
    let sortDef = { postedAt: -1 }; // default: latest
    if (sort === "price-asc") sortDef = { price: 1 };
    if (sort === "price-desc") sortDef = { price: -1 };
    if (sort === "popular") sortDef = { popularity: -1 };

    const items = await Car.find(query).sort(sortDef).lean();
    
    // For filters, we usually need all cars or distinct values
    const allCars = await Car.find({}, 'model color location').lean();
    res.json({ items, filters: extractFilters(allCars) });
  } catch (error) {
    next(error);
  }
});

app.get("/api/cars/:id", async (req, res, next) => {
  try {
    const car = await Car.findOneAndUpdate(
      { id: req.params.id },
      { $inc: { views: 1 } },
      { new: true }
    ).lean();
    
    if (!car) return res.status(404).json({ message: "Car not found" });
    return res.json(car);
  } catch (error) {
    return next(error);
  }
});

app.post("/api/cars/:id/buy", async (req, res, next) => {
  try {
    const carId = req.params.id;
    const purchaseDetails = req.body;
    // Find car and verify it's available
    const car = await Car.findOne({ id: carId }).lean();
    if (!car) return res.status(404).json({ message: "Car not found" });
    if (car.status === "sold") return res.status(400).json({ message: "Car is already sold" });

    // Mark car as sold
    await Car.findOneAndUpdate(
      { id: carId },
      { $set: { status: "sold", buyerId: DEMO_USER_ID, purchaseDetails } },
      { new: true }
    ).lean();

    // Add to user's purchases
    await User.findOneAndUpdate(
      { id: DEMO_USER_ID },
      { $addToSet: { purchases: carId } }
    );

    return res.json({ message: "Purchase successful", carId });
  } catch (error) {
    return next(error);
  }
});

app.get("/api/me/purchases", async (_req, res, next) => {
  try {
    const user = await User.findOne({ id: DEMO_USER_ID }).lean();
    if (!user) return res.status(404).json({ message: "User not found" });

    const ids = user.purchases || [];
    const items = await Car.find({ id: { $in: ids } }).lean();
    return res.json({ items });
  } catch (error) {
    return next(error);
  }
});

app.post("/api/auth/login", async (req, res, next) => {
  try {
    const payload = loginSchema.parse(req.body);
    const user = await User.findOne({
      $or: [
        { email: payload.identifier },
        { phone: payload.identifier }
      ],
      password: payload.password
    }).lean();
    
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    return res.json({ token: `demo-token-${user.id}`, user: safeUser(user) });
  } catch (error) {
    return next(error);
  }
});

app.post("/api/auth/register", async (req, res, next) => {
  try {
    const payload = registerSchema.parse(req.body);
    
    const existing = await User.findOne({ email: payload.email }).lean();
    if (existing) return res.status(409).json({ message: "Email already registered" });

    const user = new User({
      id: `user-${nanoid(8)}`,
      ...payload,
      location: "",
      bio: "",
      avatar: `https://i.pravatar.cc/120?u=${encodeURIComponent(payload.email)}`,
      createdAt: new Date().toISOString(),
      favorites: []
    });
    await user.save();

    return res.status(201).json({ token: `demo-token-${user.id}`, user: safeUser(user.toObject()) });
  } catch (error) {
    return next(error);
  }
});

app.post("/api/auth/forgot-password", (req, res, next) => {
  try {
    forgotPasswordSchema.parse(req.body);
    return res.json({ message: "If the email exists, a reset link has been sent." });
  } catch (error) {
    return next(error);
  }
});

app.get("/api/me/profile", async (_req, res, next) => {
  try {
    const user = await User.findOne({ id: DEMO_USER_ID }).lean();
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.json(safeUser(user));
  } catch (error) {
    return next(error);
  }
});

app.patch("/api/me/profile", async (req, res, next) => {
  try {
    const payload = updateProfileSchema.parse(req.body);
    const user = await User.findOneAndUpdate(
      { id: DEMO_USER_ID },
      { $set: payload },
      { new: true }
    ).lean();
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.json(safeUser(user));
  } catch (error) {
    return next(error);
  }
});

app.get("/api/me/listings", async (_req, res, next) => {
  try {
    const items = await Car.find({ ownerId: DEMO_USER_ID }).sort({ postedAt: -1 }).lean();
    
    const analytics = {
      totalViews: items.reduce((sum, c) => sum + (c.views || 0), 0),
      activeCount: items.filter((c) => c.status === "active").length,
      inquiries: 12
    };
    return res.json({ items, analytics });
  } catch (error) {
    return next(error);
  }
});

app.post("/api/me/listings", async (req, res, next) => {
  try {
    const payload = createListingSchema.parse(req.body);
    const profile = await User.findOne({ id: DEMO_USER_ID }).lean();
    if (!profile) return res.status(404).json({ message: "User not found" });

    const defaultImage =
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=80";
    const image = payload.image || defaultImage;
    const gallery = payload.gallery && payload.gallery.length ? payload.gallery : [image];

    const listing = new Car({
      id: `car-${nanoid(8)}`,
      ...payload,
      image,
      gallery,
      seats: payload.seats || 4,
      postedAt: new Date().toISOString().slice(0, 10),
      status: "pending",
      popularity: 0,
      views: 0,
      highlight: "New listing",
      seller: {
        name: profile.name,
        phone: payload.phone || profile.phone,
        location: payload.location,
        verified: true,
        avatar: profile.avatar
      },
      ownerId: DEMO_USER_ID
    });

    await listing.save();
    return res.status(201).json(listing.toObject());
  } catch (error) {
    return next(error);
  }
});

app.patch("/api/me/listings/:id/sold", async (req, res, next) => {
  try {
    const listing = await Car.findOneAndUpdate(
      { id: req.params.id, ownerId: DEMO_USER_ID },
      { $set: { status: "sold" } },
      { new: true }
    ).lean();
    if (!listing) return res.status(404).json({ message: "Listing not found" });
    return res.json(listing);
  } catch (error) {
    return next(error);
  }
});

app.delete("/api/me/listings/:id", async (req, res, next) => {
  try {
    const result = await Car.deleteOne({ id: req.params.id, ownerId: DEMO_USER_ID });
    if (result.deletedCount === 0) return res.status(404).json({ message: "Listing not found" });
    
    // Remove from all favorites
    await User.updateMany({}, { $pull: { favorites: req.params.id } });
    
    return res.status(204).end();
  } catch (error) {
    return next(error);
  }
});

app.get("/api/me/favorites", async (_req, res, next) => {
  try {
    const user = await User.findOne({ id: DEMO_USER_ID }).lean();
    if (!user) return res.status(200).json({ ids: [], items: [] });
    
    const ids = user.favorites || [];
    const items = await Car.find({ id: { $in: ids } }).lean();
    return res.json({ ids, items });
  } catch (error) {
    return next(error);
  }
});

app.post("/api/me/favorites/:carId/toggle", async (req, res, next) => {
  try {
    const carId = req.params.carId;
    const car = await Car.findOne({ id: carId }).lean();
    if (!car) return res.status(404).json({ message: "Car not found" });

    const user = await User.findOne({ id: DEMO_USER_ID });
    if (!user) return res.status(404).json({ message: "User not found" });

    const current = user.favorites || [];
    if (current.includes(carId)) {
      user.favorites = current.filter(id => id !== carId);
    } else {
      user.favorites.push(carId);
    }
    await user.save();

    return res.json({ ids: user.favorites });
  } catch (error) {
    return next(error);
  }
});

app.use((error, _req, res, _next) => {
  if (error?.name === "ZodError") {
    return res.status(400).json({
      message: "Validation failed",
      issues: error.issues.map((issue) => ({ path: issue.path.join("."), message: issue.message }))
    });
  }
  return res.status(500).json({ message: error?.message || "Internal server error" });
});

export { app };

const isMain = process.argv[1] && process.argv[1].includes("server.js");

if (isMain || !process.argv[1] || process.env.NODE_ENV !== "test") {
  connectDB().then(() => {
    app.listen(config.port, () => {
      console.log(`Art Deco Auto backend running on http://localhost:${config.port}`);
    });
  }).catch(err => {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
  });
}
