const Product = require('../models/product');

const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

const getProducts = async (req, res) => {
  try {
    const { search, category, minPrice, maxPrice, sort } = req.query;
    let filter = {};
    if (search) filter.name = { $regex: search, $options: 'i' };
    if (category) filter.category = category;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    let query = Product.find(filter);
    if (sort === 'low') query = query.sort({ price: 1 });
    if (sort === 'high') query = query.sort({ price: -1 });
    const products = await query;
    res.json(products);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const getProductById = async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Product illai' });
  res.json(p);
};

const updateProduct = async (req, res) => {
  const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!p) return res.status(404).json({ message: 'Product illai' });
  res.json(p);
};

const deleteProduct = async (req, res) => {
  const p = await Product.findByIdAndDelete(req.params.id);
  if (!p) return res.status(404).json({ message: 'Product illai' });
  res.json({ message: 'Deleted' });
};

module.exports = { createProduct, getProducts, getProductById, updateProduct, deleteProduct };