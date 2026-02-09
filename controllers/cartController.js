const sendResponse = require("../utils/sendResponse");
const STATUS = require("../constants/statusCodes");
const MSG = require("../constants/messages");
const { cartService } = require("../services/cartService");

exports.addToCart = async (req, res) => {
  try {
    const cart = await cartService.addToCart(
      req.user._id,
      req.params.productId,
    );
    sendResponse(res, STATUS.OK, MSG.PRODUCT.ADDED, cart);
  } catch (err) {
    sendResponse(res, STATUS.NOT_FOUND, err.message);
  }
};

exports.updateQuantity = async (req, res) => {
  try {
    const cart = await cartService.updateQuantity(
      req.user._id,
      req.params.productId,
      req.validatedData.quantity,
    );

    sendResponse(res, STATUS.OK, MSG.CART.UPDATED, cart);
  } catch (err) {
    sendResponse(res, STATUS.BAD_REQUEST, err.message);
  }
};

exports.getCart = async (req, res) => {
  try {
    const cart = await cartService.getCart(req.user._id);

    if (!cart) return res.json([]);

    sendResponse(res, STATUS.OK, MSG.CART.FETCHED, cart || []);
  } catch (err) {
    sendResponse(res, STATUS.NOT_FOUND, err.message);
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const cart = await cartService.removeFromCart(
      req.user._id,
      req.params.productId,
    );
    sendResponse(res, STATUS.OK, MSG.CART.FETCHED, cart);
  } catch (err) {
    sendResponse(res, STATUS.NOT_FOUND, err.message);
  }
};
