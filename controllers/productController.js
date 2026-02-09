const Product = require("../models/ProductModel");
const sendResponse = require("../utils/sendResponse");
const STATUS = require("../constants/statusCodes");
const MSG = require("../constants/messages");

exports.createProduct = async (req, res) => {
  try {
    const validated = req.validatedData;
    const product = await Product.create(validated);
    sendResponse(res, STATUS.CREATED, MSG.PRODUCT.CREATED, product)
  } catch (err) {
    sendResponse(res, STATUS.SERVER_ERROR, MSG.GENERIC_ERROR, { message: err.message })
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find(
      req.user.role === "user" ? { visible: true } : {},
    );
    res.json(products);
  } catch (err) {
    sendResponse(res, STATUS.SERVER_ERROR, MSG.GENERIC_ERROR, { message: err.message })
  }
};

exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product || (req.user.role === "user" && !product.visible)) {
      return sendResponse(res, STATUS.NOT_FOUND, MSG.PRODUCT.NOT_FOUND)
    }
    res.json(product);
  } catch (err) {
    sendResponse(res, STATUS.SERVER_ERROR, MSG.GENERIC_ERROR, { message: err.message })
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const validated = req.validatedData;
    const product = await Product.findByIdAndUpdate(req.params.id, validated, {
      new: true,
    });

    if (!product) {
      return sendResponse(res, STATUS.NOT_FOUND, MSG.PRODUCT.NOT_FOUND)
    }
    res.json(product);
  } catch (err) {
    sendResponse(res, STATUS.SERVER_ERROR, MSG.GENERIC_ERROR, { message: err.message })
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return sendResponse(res, STATUS.NOT_FOUND, MSG.PRODUCT.NOT_FOUND)
    }
    sendResponse(res, STATUS.OK, MSG.PRODUCT.DELETED, {deletedProduct: product})
  } catch (err) {
    sendResponse(res, STATUS.SERVER_ERROR, MSG.GENERIC_ERROR, { message: err.message })
  }
};
