const Product = require("../models/ProductModel");
const { productSchema } = require("../validation/productValidation");

exports.createProduct = async (req, res) => {
  try {
    const validated = productSchema.parse(req.validatedData);
    const product = await Product.create(validated);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find(
      req.user.role === "user" ? { visible: true } : {},
    );
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product || (req.user.role === "user" && !product.visible)) {
      return res.status(404).json({ message: "product not found" });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const validated = productSchema.parse(req.validatedData);
    const product = await Product.findByIdAndUpdate(req.params.id, validated, {
      new: true,
    });

    if (!product) {
      return res.status(404).json({ message: "product not found" });
    }
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "product not found" });
    }
    res.json({ message: "product deleted", deletedProduct: product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
