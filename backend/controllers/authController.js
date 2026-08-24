const Customer = require('../models/Customer');

exports.login = async (req, res, next) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      const error = new Error('Email is required');
      error.statusCode = 400;
      throw error;
    }

    let customer = await Customer.findOne({ email });
    
    // If customer doesn't exist, for the sake of the exam demonstration, let's create one.
    if (!customer) {
      customer = await Customer.create({
        name: email.split('@')[0],
        email: email
      });
    }

    // Simple token mechanism
    const token = `exam-token-${customer._id}`;

    res.status(200).json({
      customer,
      token
    });
  } catch (error) {
    next(error);
  }
};
