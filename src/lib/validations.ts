import { z } from "zod";

export const PRAYAGRAJ_AREAS = [
  "Khuldabad",
  "Chowk",
  "Mundera",
  "Sulem Sarai",
  "Kareli",
  "Civil Lines",
  "Allahabad University Area",
  "Katra",
  "George Town",
  "Naini",
  "Jhunsi",
  "Tagore Town",
  "Lukerganj",
  "Other Nearby Area (Prayagraj)",
] as const;

export const CAKE_FLAVORS = [
  "Belgian Chocolate Truffle",
  "Fresh Pineapple & Vanilla Bean",
  "Butterscotch Praline",
  "Rasmalai & Cardamom",
  "Red Velvet Cream Cheese",
  "Rose & Pistachio",
  "Blueberry Compote",
] as const;

export const ORDER_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "BAKING",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
] as const;

export const PAYMENT_TYPES = ["DEPOSIT", "FULL"] as const;

export const categoryInputSchema = z.object({
  name: z.string().trim().min(2, "Category name is required").max(80),
  description: z.string().trim().max(400).optional().default(""),
  imageUrl: z
    .string()
    .trim()
    .url("Image URL must be a valid URL")
    .optional()
    .or(z.literal("")),
  displayOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const cakeInputSchema = z.object({
  name: z.string().trim().min(2, "Cake name is required").max(120),
  description: z.string().trim().max(600).optional().default(""),
  price: z.coerce
    .number()
    .int("Price must be a whole number in INR")
    .min(250, "Minimum price is ₹250")
    .max(100000, "Maximum price is ₹1,00,000"),
  categoryId: z.string().trim().min(1, "Please select a category"),
  imageUrl: z
    .string()
    .trim()
    .url("Please provide a valid Cloudinary or S3 image URL")
    .or(z.literal("")),
  isEgglessAvailable: z.boolean().default(true),
  isAvailable: z.boolean().default(true),
});

export const preorderFormSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(100),
  customerEmail: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  customerPhone: z
    .string()
    .trim()
    .regex(
      /^(\+91[\-\s]?)?[6-9]\d{9}$/,
      "Enter a valid 10-digit Indian mobile number"
    ),
  cakeId: z.string().trim().min(1, "Please select a cake"),
  preorderDate: z.string().refine(
    (value) => {
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return false;
      // Must be at least 20 hours in the future (24hr preorder policy with small buffer)
      const minDate = new Date(Date.now() + 20 * 60 * 60 * 1000);
      return date >= minDate;
    },
    {
      message: "Preorders require at least 24 hours advance notice",
    }
  ),
  deliveryArea: z.string().trim().min(2, "Select your Prayagraj delivery area"),
  deliveryAddress: z
    .string()
    .trim()
    .min(10, "Please enter your complete delivery address with landmark")
    .max(400),
  flavor: z.string().trim().min(2, "Please choose a flavor").max(80),
  weightKg: z.coerce
    .number()
    .min(0.5, "Minimum weight is 0.5 kg")
    .max(15, "For orders above 15 kg, please contact us on WhatsApp"),
  isEggless: z.boolean().default(true),
  customMessage: z.string().trim().max(180).optional().default(""),
  paymentType: z.enum(PAYMENT_TYPES).default("DEPOSIT"),
});

export const orderStatusUpdateSchema = z.object({
  status: z.enum(ORDER_STATUSES),
});

export const verifyPaymentSchema = z.object({
  orderId: z.string().min(1),
  razorpayOrderId: z.string().min(1),
  razorpayPaymentId: z.string().min(1),
  razorpaySignature: z.string().min(1),
});

export type CategoryInput = z.infer<typeof categoryInputSchema>;
export type CakeInput = z.infer<typeof cakeInputSchema>;
export type PreorderFormInput = z.infer<typeof preorderFormSchema>;
export type OrderStatusUpdateInput = z.infer<typeof orderStatusUpdateSchema>;
export type VerifyPaymentInput = z.infer<typeof verifyPaymentSchema>;
