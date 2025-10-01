const Product = require('../models/Product');


exports.createProduct = async (req, res) => {
  try {
    const { title, category, subCategory, price, unit, subunit } = req.body;

    // Collect all image filenames
    const images = req.files.map(file => file.filename);

    const product = new Product({
      title,
      category,
      subCategory,
      price,
      unit,
      subunit,
      image: images
    });

    await product.save();
    res.status(201).json(product);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


// GET all products
exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// GET one product
exports.getProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

exports.updateProduct = async (req, res) => {
  try {
    const { title, category, subCategory, price, unit, subunit } = req.body;

    const updateData = { title, category, subCategory, price, unit, subunit };

    // If new images uploaded
    if (req.files && req.files.length > 0) {
      updateData.image = req.files.map(file => file.filename);
    }

    const updated = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });

    if (!updated) return res.status(404).json({ message: 'Product not found' });

    res.json(updated);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


// DELETE product
exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Product deleted' });
};
