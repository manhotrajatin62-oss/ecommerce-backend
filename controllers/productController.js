const sendResponse = require("../utils/sendResponse");
const STATUS = require("../constants/statusCodes");
const MSG = require("../constants/messages");
const { productService } = require("../services/productService");

exports.createProduct = async (req, res) => {
  try {
    const product = await productService.createProduct(req.validatedData);
    sendResponse(res, STATUS.CREATED, MSG.PRODUCT.CREATED, product);
  } catch (err) {
    sendResponse(res, STATUS.SERVER_ERROR, err.message);
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await productService.getProducts(req.user.role);
    sendResponse(res, STATUS.OK, MSG.SUCCESS, products);
  } catch (err) {
    sendResponse(res, STATUS.SERVER_ERROR, err.message);
  }
};

exports.getProduct = async (req, res) => {
  try {
    const product = await productService.getProduct(
      req.params.id,
      req.user.role,
    );

    sendResponse(res, STATUS.OK, MSG.PRODUCT.FETCHED, product);
  } catch (err) {
    sendResponse(res, STATUS.SERVER_ERROR, err.message);
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await productService.updateProduct(
      req.validatedData,
      req.params.id,
    );

    sendResponse(res, STATUS.OK, MSG.PRODUCT.UPDATED, product);
  } catch (err) {
    sendResponse(res, STATUS.SERVER_ERROR, err.message);
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await productService.deleteProduct(req.params.id);
    sendResponse(res, STATUS.OK, MSG.PRODUCT.DELETED, {
      deletedProduct: product,
    });
  } catch (err) {
    sendResponse(res, STATUS.SERVER_ERROR, err.message);
  }
};
