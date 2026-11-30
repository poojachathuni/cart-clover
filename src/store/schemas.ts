import { z } from "zod";

const emailSchema = z.string().trim().email("Enter a valid email address.").max(255);

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(1, "Enter your full name.").max(100, "Name is too long."),
  email: emailSchema,
  address: z.string().trim().min(1, "Enter your shipping address.").max(300, "Address is too long."),
  cardNumber: z
    .string()
    .trim()
    .refine(
      (value) => /^[0-9 ]+$/.test(value) && /^[0-9]{13,19}$/.test(value.replaceAll(" ", "")),
      "Enter a card number with 13–19 digits.",
    ),
});

export const orderItemSchema = z.object({
  productId: z.string().min(1),
  name: z.string().min(1).max(120),
  category: z.enum(["Electronics", "Fashion", "Home", "Sports"]),
  imageEmoji: z.string().max(12),
  artTone: z.enum(["lilac", "citrus", "mint", "coral", "sky", "rose"]),
  unitPrice: z.number().finite().nonnegative(),
  quantity: z.number().int().positive(),
});

export const orderSchema = z.object({
  id: z.string().regex(/^ORD-[A-Z0-9]{8}$/),
  paymentReference: z.string().min(1).max(40),
  customerName: z.string().min(1).max(100),
  email: z.string().email().max(255),
  shippingAddress: z.string().min(1).max(300),
  createdAt: z.string().datetime(),
  items: z.array(orderItemSchema).min(1),
  total: z.number().finite().nonnegative(),
});

export const persistedStoreSchema = z.object({
  stockByProductId: z.record(z.string(), z.number().int().nonnegative()),
  cart: z.array(z.object({ productId: z.string().min(1), quantity: z.number().int().positive() })),
  orders: z.array(orderSchema),
  lastEmail: z.union([z.literal(""), z.string().email().max(255)]),
});

export const historyEmailSchema = z.string().trim().email("Enter a valid email address.").max(255);

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;