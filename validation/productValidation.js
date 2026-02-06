const { z } = require("zod");

exports.productSchema = z.object({
  name: z
    .string()
    .min(2, "Product name must be at least 2 characters")
    .max(120, "Product name too long")
    .trim(),

  description: z
    .string()
    .max(500, "Description cannot exceed 500 characters")
    .trim()
    .optional(),

  price: z
    .number({ invalid_type_error: "Price must be a number" })
    .positive("Price must be greater than 0"),

  visible: z.boolean().optional()
});
