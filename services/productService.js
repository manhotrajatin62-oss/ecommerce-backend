const Product = require("../models/ProductModel");
const MSG = require("../constants/messages");

const createProduct = async (validated) => {
  const product = await Product.create(validated);
  return product;
};

const getProducts = async (role) => {
  const products = await Product.find(role === "user" ? { visible: true } : {});
  return products;
};

const getProduct = async (id, role) => {
  const product = await Product.findById(id);

  if (!product || (role === "user" && !product.visible)) {
    throw new Error(MSG.PRODUCT.NOT_FOUND);
  }
  return product;
};

const updateProduct = async (validated, id) => {
  const product = await Product.findByIdAndUpdate(id, validated, {
    new: true,
  });

  if (!product) {
    throw new Error(MSG.PRODUCT.NOT_FOUND);
  }
  return product;
};

const deleteProduct = async (id) => {
  const product = await Product.findByIdAndDelete(id);

  if (!product) {
    throw new Error(MSG.PRODUCT.NOT_FOUND);
  }
  return product;
};

exports.productService = {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
};
