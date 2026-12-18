const Product = require('../models/product');
const Order = require('../models/order');

// RapidMiner concept: User vaangina category vachu recommend pannurom
// RapidMiner la: Data -> Filter -> Recommendation model nu process pannuvom
const getRecommendations = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).populate('products.product');
    let categories = [];
    orders.forEach(o => o.products.forEach(p => {
      if (p.product) categories.push(p.product.category);
    }));

    let recommended;
    if (categories.length > 0) {
      recommended = await Product.find({ category: { $in: categories } }).limit(5);
    } else {
      recommended = await Product.find().limit(5);
    }
    res.json({ message: 'RapidMiner based recommendation', basedOnCategories: categories, recommended });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { getRecommendations };