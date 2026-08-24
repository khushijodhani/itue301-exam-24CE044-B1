const Order = require('../models/Order');

exports.createOrder = async (req, res, next) => {
  try {
    const { restaurantId, items, totalAmount } = req.body;
    const customerId = req.customer.id; // set by authGuard

    // Validation is handled entirely by Mongoose schemas per exam requirements.

    const order = new Order({
      customerId,
      restaurantId,
      items,
      totalAmount
    });

    await order.save();
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

exports.getOrders = async (req, res, next) => {
  try {
    const customerId = req.customer.id;
    
    const orders = await Order.find({ customerId })
      .populate('customerId', 'name email')
      .populate('restaurantId', 'name cuisine');
      
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Status validation is handled natively by Mongoose enum check (`runValidators: true`)

    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!order) {
      const err = new Error('Order not found');
      err.statusCode = 404;
      throw err;
    }

    res.status(200).json(order);
  } catch (error) {
    next(error);
  }
};
