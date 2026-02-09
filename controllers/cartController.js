const Cart = require("../models/CartModel");
const Product = require("../models/ProductModel");
const sendResponse = require("../utils/sendResponse");
const STATUS = require("../constants/statusCodes");
const MSG = require("../constants/messages");

exports.addToCart = async (req, res) => {
  try {
    const { productId } = req.params;

    const product = await Product.findById(productId);
    if (!product || !product.visible) {
      return sendResponse(res, STATUS.NOT_FOUND, MSG.PRODUCT.NOT_FOUND);
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = await Cart.create({
        user: req.user._id,
        items: [{ product: productId, quantity: 1 }],
      });
      return sendResponse(res, STATUS.CREATED, MSG.CART.CREATED, cart);
    }

   const itemExists = cart.items.some(
      (item) => item.product.toString() === productId
    );

    if (itemExists) {
      return sendResponse(res, STATUS.OK, MSG.PRODUCT.EXISTS, cart)
    } 

      cart.items.push({ product: productId, quantity: 1 });
    

    await cart.save();
    sendResponse(res, STATUS.OK, MSG.PRODUCT.ADDED, cart)
  } catch (err) {
    sendResponse(res, STATUS.SERVER_ERROR, MSG.GENERIC_ERROR, {
      message: err.message,
    });
  }
};

exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate(
      "items.product",
    );

    if (!cart) return res.json([]);

    res.json(cart);
  } catch (err) {
    sendResponse(res, STATUS.SERVER_ERROR, MSG.GENERIC_ERROR, {
      message: err.message,
    });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) return sendResponse(res, STATUS.NOT_FOUND, MSG.CART.NOT_FOUND);

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== req.params.productId,
    );

    await cart.save();
    res.json(cart);
  } catch (err) {
    sendResponse(res, STATUS.SERVER_ERROR, MSG.GENERIC_ERROR, {
      message: err.message,
    });
  }
};
