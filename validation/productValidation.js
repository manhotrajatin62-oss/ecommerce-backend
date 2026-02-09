const { z } = require("zod");

exports.productSchema = z
  .object({
    name: z
      .string()
      .min(2, "Product name must be at least 2 characters")
      .max(120, "Product name too long")
      .trim()
      .optional(),

    description: z
      .string()
      .max(500, "Description cannot exceed 500 characters")
      .trim()
      .optional(),

    price: z
      .number({ invalid_type_error: "Price must be a number" })
      .positive("Price must be greater than 0")
      .optional(),

    visible: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be updated",
  });
