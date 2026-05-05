import { z } from "zod";

export const loginSchema = z.object({
  identifier: z.string().min(1),
  password: z.string().min(1)
});

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  password: z.string().min(4),
  role: z.enum(["buyer", "seller"]).default("buyer")
});

export const forgotPasswordSchema = z.object({
  email: z.string().email()
});

export const updateProfileSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email().optional(),
  phone: z.string().min(6).optional(),
  location: z.string().min(1).optional(),
  bio: z.string().optional()
});

export const createListingSchema = z.object({
  name: z.string().min(1),
  model: z.string().min(1),
  year: z.coerce.number().int().min(1880).max(2100),
  price: z.coerce.number().positive(),
  location: z.string().min(1),
  color: z.string().min(1),
  mileage: z.coerce.number().min(0),
  fuel: z.enum(["Petrol", "Diesel", "Electric", "Hybrid"]),
  transmission: z.enum(["Automatic", "Manual"]),
  condition: z.enum(["New", "Used", "Excellent"]),
  description: z.string().optional().default(""),
  phone: z.string().optional(),
  image: z.string().url().optional(),
  gallery: z.array(z.string().url()).optional(),
  seats: z.coerce.number().int().min(1).max(12).optional()
});
