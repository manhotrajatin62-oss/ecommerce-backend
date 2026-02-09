const Cart = require("../models/CartModel");
const Product = require("../models/ProductModel");
const MSG = require("../constants/messages");

const addToCart = async (userId, productId) => {
  const product = await Product.findById(productId);

  if (!product || !product.visible) {
    throw new Error(MSG.PRODUCT.NOT_FOUND);
  }

  let cart = await Cart.findOne({ user: userId });

  if (!cart) {
    return await Cart.create({
      user: userId,
      items: [{ product: productId, quantity: 1 }],
    });
  }

  const itemExists = cart.items.some(
    (item) => item.product.toString() === productId,
  );

  if (itemExists) {
    throw new Error(MSG.CART.IN_CART);
  }

  cart.items.push({ product: productId, quantity: 1 });

  await cart.save();
  return cart;
};

const updateQuantity = async (userId, productId, quantity) => {
  const cart = await Cart.findOne({ user: userId });

  if (!cart) {
    throw new Error(MSG.CART.NOT_FOUND);
  }

  const item = cart.items.find((item) => item.product.toString() === productId);

  if (!item) {
    throw new Error(MSG.CART.NOT_IN_CART);
  }

  item.quantity = quantity;
  await cart.save();
  return cart;
};

const getCart = async (userId) => {
  return await Cart.findOne({ user: userId }).populate("items.product");
};

const removeFromCart = async (userId, productId) => {
  const cart = await Cart.findOne({ user: userId });

  if (!cart) throw new Error(MSG.CART.NOT_FOUND);

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== productId,
  );

  await cart.save();
  return cart;
};

exports.cartService = {
  getCart,
  addToCart,
  removeFromCart,
  updateQuantity,
};
