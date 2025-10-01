const Order = require('../models/Order');
const Product = require('../models/Product');

// Create a new order (purchase)
exports.createOrder = async (req, res) => {
  try {
    const userId = req.user.id;  // from auth middleware
    const { products } = req.body; // expect array [{ product: productId, quantity }]

    // Validate products array exists and is not empty
    if (!products || !products.length) {
      return res.status(400).json({ message: 'No products provided' });
    }

    // Calculate total price
    let totalPrice = 0;

    for (const item of products) {
      const product = await Product.findById(item.product);
      if (!product) return res.status(404).json({ message: 'Product not found' });

      totalPrice += product.price * item.quantity;
    }

    // Create order
    const order = new Order({
      user: userId,
      products,
      totalPrice
    });

    await order.save();
    res.status(201).json(order);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all orders for current user
exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await Order.find({ user: userId })
      .populate('products.product', 'title price image')
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.getAllOrders = async (req, res) => {
  try {
    // Only admin can access this, middleware will check role

    const orders = await Order.find()
      .populate('user', 'name email') // populate user details (name, email)
      .populate('products.product', 'title price image') // product details
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};