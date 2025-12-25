import { z } from 'zod';

// Measurement schemas
export const measurementSchema = z.object({
  chest: z.number().min(0).optional(),
  waist: z.number().min(0).optional(),
  shoulder: z.number().min(0).optional(),
  sleeveLength: z.number().min(0).optional(),
  shirtLength: z.number().min(0).optional(),
  neck: z.number().min(0).optional(),
  trouserLength: z.number().min(0).optional(),
  trouserWaist: z.number().min(0).optional(),
  thigh: z.number().min(0).optional(),
  bottom: z.number().min(0).optional(),
  shalwarLength: z.number().min(0).optional(),
  shalwarWaist: z.number().min(0).optional(),
  coatLength: z.number().min(0).optional(),
  coatChest: z.number().min(0).optional(),
});

export type Measurement = z.infer<typeof measurementSchema>;

// Customer schema
export const customerSchema = z.object({
  id: z.string(),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Phone must be at least 10 digits'),
  address: z.string().optional(),
  measurements: measurementSchema,
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Customer = z.infer<typeof customerSchema>;

// Order status
export const orderStatusSchema = z.enum(['pending', 'in_progress', 'ready', 'delivered']);
export type OrderStatus = z.infer<typeof orderStatusSchema>;

// Dress types
export const dressTypeSchema = z.enum([
  'shalwar_kameez',
  'suit_2_piece',
  'suit_3_piece',
  'shirt',
  'trouser',
  'coat',
  'waistcoat',
  'kurta',
  'other',
]);
export type DressType = z.infer<typeof dressTypeSchema>;

// Order schema
export const orderSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  dressType: dressTypeSchema,
  quantity: z.number().min(1),
  description: z.string().optional(),
  orderDate: z.date(),
  deliveryDate: z.date(),
  status: orderStatusSchema,
  stitchingCharge: z.number().min(0),
  advancePayment: z.number().min(0),
  remainingAmount: z.number(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Order = z.infer<typeof orderSchema>;

// Form schemas (without auto-generated fields)
export const customerFormSchema = customerSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type CustomerFormData = z.infer<typeof customerFormSchema>;

export const orderFormSchema = z.object({
  customerId: z.string().min(1, 'Please select a customer'),
  dressType: dressTypeSchema,
  quantity: z.number().min(1, 'Quantity must be at least 1'),
  description: z.string().optional(),
  deliveryDate: z.date(),
  stitchingCharge: z.number().min(0, 'Stitching charge cannot be negative'),
  advancePayment: z.number().min(0, 'Advance payment cannot be negative'),
});

export type OrderFormData = z.infer<typeof orderFormSchema>;

// Dress type labels
export const dressTypeLabels: Record<DressType, string> = {
  shalwar_kameez: 'Shalwar Kameez',
  suit_2_piece: '2-Piece Suit',
  suit_3_piece: '3-Piece Suit',
  shirt: 'Shirt',
  trouser: 'Trouser',
  coat: 'Coat',
  waistcoat: 'Waistcoat',
  kurta: 'Kurta',
  other: 'Other',
};

// Status labels
export const statusLabels: Record<OrderStatus, string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  ready: 'Ready',
  delivered: 'Delivered',
};
