import { z } from "zod";

export const ShipmentSchema = z.object({
  originAddress: z.object({
    country: z.string().length(2),
  }),
  destinationAddress: z.object({
    country: z.string().length(2),
  }),
  packages: z
    .array(
      z.object({
        quantity: z.number().positive(),
        weight: z.number().positive(),
        dimensions: z.object({
          width: z.number().positive(),
          height: z.number().positive(),
          length: z.number().positive(),
        }),
      }),
    )
    .min(1),
});
