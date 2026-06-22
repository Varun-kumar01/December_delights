import * as z from "zod";

export const franchiseApplicationSchema = z.object({
  fullName: z.string().min(3, "Enter your full legal name."),
  email: z.email("Enter a valid email address."),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10 digit Indian mobile number."),
  currentOccupation: z.string().min(2, "Tell us your current occupation."),
  city: z.string().min(2, "City is required."),
  state: z.string().min(2, "State is required."),
  tier: z.enum(["TIER_1", "TIER_2", "TIER_3"]),
  investmentCapacity: z.enum(["RANGE_50L_1CR", "RANGE_1CR_2CR", "RANGE_2CR_PLUS"]),
  businessExperience: z.string().min(10, "Share a short summary of your business experience."),
  preferredLocation: z.string().min(2, "Preferred location is required."),
  capitalSource: z.string().min(2, "Capital source is required."),
  timeline: z.enum(["0-3 months", "3-6 months", "6-12 months"]),
  aadhaar: z.custom<FileList>().optional(),
  pan: z.custom<FileList>().optional(),
  bankStatement: z.custom<FileList>().optional(),
  addressProof: z.custom<FileList>().optional(),
  identityProof: z.custom<FileList>().optional(),
  acceptedTerms: z.boolean().refine((value) => value, "You must accept the terms."),
  paymentMode: z.enum(["RAZORPAY", "MANUAL"]),
});

export type FranchiseApplicationValues = z.infer<typeof franchiseApplicationSchema>;

export const loginSchema = z.object({
  email: z.email("Enter a valid email address.").trim().toLowerCase(),
  password: z.string().min(1, "Password is required."),
});

export const registerSchema = z.object({
  fullName: z.string().min(3, "Enter your full name.").trim(),
  email: z.email("Enter a valid email address.").trim().toLowerCase(),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10 digit Indian mobile number."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .regex(/[A-Za-z]/, "Password must contain a letter.")
    .regex(/\d/, "Password must contain a number."),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
