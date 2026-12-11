import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(1, "Please enter your password."),
});

export const registerSchema = z
  .object({
    full_name: z.string().min(2, "Please enter your full name."),
    email: z.string().email("Please enter a valid email address."),
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirm_password: z.string().min(8, "Please confirm your password."),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match.",
    path: ["confirm_password"],
  });

export const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

export const resetPasswordSchema = z
  .object({
    new_password: z.string().min(8, "Password must be at least 8 characters."),
    confirm_password: z.string().min(8, "Please confirm your password."),
  })
  .refine((data) => data.new_password === data.confirm_password, {
    message: "Passwords do not match.",
    path: ["confirm_password"],
  });

export const contactSchema = z.object({
  full_name: z.string().min(2, "Please enter your name."),
  business: z.string().optional().default(""),
  service: z.string().min(2, "Please choose what you need."),
  message: z.string().min(5, "Please tell us a little about it."),
  phone: z.string().min(5, "Please enter a phone or WhatsApp number."),
  email: z.string().email("Please enter a valid email address.").or(z.literal("")).optional().default(""),
  website_hp: z.string().optional().default(""),
});

export const projectSchema = z.object({
  enquiry_type: z.string().min(2, "Please choose what brings you here."),
  services: z.array(z.string()).default([]),
  order_ref: z.string().optional().default(""),
  project_details: z.string().min(10, "Please share a few details about what you need."),
  budget: z.string().optional().default(""),
  timeline: z.string().optional().default(""),
  files_link: z.string().optional().default(""),
  full_name: z.string().min(2, "Please enter your name."),
  business: z.string().optional().default(""),
  phone: z.string().min(5, "Please enter your WhatsApp or phone number."),
  email: z.string().email("Please enter a valid email address.").or(z.literal("")).optional().default(""),
  city: z.string().optional().default(""),
  contact_pref: z.string().default("WhatsApp"),
  consent_accepted: z.boolean().refine((v) => v, "Please confirm we may contact you back."),
  website_hp: z.string().optional().default(""),
});

export const feedbackSchema = z.object({
  full_name: z.string().min(2, "Please enter your name."),
  business: z.string().optional().default(""),
  website: z.string().optional().default(""),
  service: z.string().min(2, "Please choose what we built for you."),
  rating: z.string().min(1, "Please select an overall rating."),
  feedback: z.string().min(10, "Please share your experience."),
  publish_ok: z.string().min(2, "Please indicate your publishing preference."),
  email: z.string().email("Please enter a valid email address."),
  website_hp: z.string().optional().default(""),
});

export const waitlistSchema = z.object({
  full_name: z.string().min(2, "Please enter your name."),
  business: z.string().optional().default(""),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().optional().default(""),
  lead_tracking: z.string().optional().default(""),
  team_size: z.string().optional().default(""),
  use_case: z.string().optional().default(""),
  notes: z.string().optional().default(""),
  website_hp: z.string().optional().default(""),
});

export function getCookie(name: string): string {
  if (typeof document === "undefined") return "";
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : "";
}
