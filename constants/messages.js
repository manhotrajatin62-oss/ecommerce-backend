const MESSAGES = {
  GENERIC_ERROR: "something went wrong",
  INVALID_CREDENTIALS: "invalid credentials",
  VALIDATION_ERROR: "validation failed",
  UNAUTHORIZED: "you are not authorized",
  FORBIDDEN: "access denied",
  INVALID_TOKEN: "invalid token",
  SUCCESS: "success",
  USER: {
    NOT_FOUND: "user not found",
    EXISTS: "user already exists",
    CREATED: "user created successfully",
    LOGGED: "user logged in",
    PROFILE: "failed to fetch user profile"
  },
  PRODUCT: {
    EXISTS: "product already exists",
    NOT_FOUND: "product not found",
    ADDED: "product added successfully",
    DELETED: "product deleted successfully",
    CREATED: "product created successfully",
    UPDATED: "product updated successfully",
    FETCHED: "product fetched successfully",
  },
  CART: {
    NOT_FOUND: "cart not found",
    CREATED: "cart created successfully",
    FETCHED: "cart data fetched successfully",
    IN_CART: "product already in cart",
    NOT_IN_CART: "item not in cart",
    UPDATED: "quantity updated"
  },
};

module.exports = MESSAGES;
