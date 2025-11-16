import Product from "../models/Product.js";

// @desc   Get all products
// @route  GET /api/products
export const getProducts = async (req, res) => {
  try {
    const pageSize = Number(req.query.limit) || 10;
    const page = Number(req.query.page) || 1;

    const count = await Product.countDocuments();
    const products = await Product.find()
      .sort({ createdAt: -1 }) // Sort by recently added
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.status(200).json({ products, page, pages: Math.ceil(count / pageSize), total: count });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products", error: error.message });
  }
};

// @desc   Create new product
// @route  POST /api/products
export const createProduct = async (req, res) => {
  try {
    const { name, category, price, stock, supplier, description, image } = req.body;

    if (!name || !category || price == null || stock == null || !image) {
      console.log(name, category, price, stock, image);
      return res.status(400).json({ message: "All required fields must be filled" });
    }

    const product = new Product({
      name,
      category,
      price,
      stock,
      supplier,
      description,
      image,
    });

    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(500).json({ message: "Failed to create product", error: error.message });
  }
};

// @desc   Update product by ID
// @route  PUT /api/products/:id
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Product.findByIdAndUpdate(id, req.body, { new: true });

    if (!updated) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update product", error: error.message });
  }
};

// @desc   Delete product by ID
// @route  DELETE /api/products/:id
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Product.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete product", error: error.message });
  }
};
