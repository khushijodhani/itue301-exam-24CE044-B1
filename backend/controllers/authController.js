const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const store = require('../utils/memoryStore');

function signToken(customer) {
  return jwt.sign(
    { id: customer._id, role: customer.role },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
}

function sanitizeCustomer(customer) {
  return {
    id: customer._id,
    name: customer.name,
    email: customer.email,
    phone: customer.phone,
    role: customer.role,
  };
}

async function register(req, res, next) {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Name is required.',
      });
    }

    if (!email || typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Email is required.',
      });
    }

    if (!password || typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password is required and must be at least 6 characters.',
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = store.customers.find((c) => c.email === normalizedEmail);
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    // Always assign customer role; ignore any role sent by client
    const newCustomer = {
      _id: `cust-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      password: passwordHash,
      phone: phone ? String(phone).trim() : '',
      role: 'customer',
      createdAt: new Date(),
    };

    store.customers.push(newCustomer);

    const token = signToken(newCustomer);

    return res.status(201).json({
      success: true,
      token,
      customer: sanitizeCustomer(newCustomer),
    });
  } catch (err) {
    return next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required.',
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const customer = store.customers.find((c) => c.email === normalizedEmail);

    if (!customer) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const isMatch = await bcrypt.compare(password, customer.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const token = signToken(customer);

    return res.status(200).json({
      success: true,
      token,
      customer: sanitizeCustomer(customer),
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  register,
  login,
};
