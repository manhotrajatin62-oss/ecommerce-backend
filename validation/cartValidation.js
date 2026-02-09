const { z } = require("zod");

exports.updateQuantitySchema = z.object({
  quantity: z.coerce
    .number()
    .int("Quantity should be a whole number")
    .min(1, "Quantity should not be 0")
    .max(50, "Quantity should not be more than 50")
});
