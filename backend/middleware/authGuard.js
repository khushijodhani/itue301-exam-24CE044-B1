const authGuard = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Missing or invalid authentication token' });
  }

  const token = authHeader.split(' ')[1];
  
  if (!token || !token.startsWith('exam-token-')) {
    const err = new Error('Invalid authentication token');
    err.name = 'UnauthorizedError';
    return next(err);
  }

  const customerId = token.replace('exam-token-', '');
  req.customer = { id: customerId }; 

  next();
};

module.exports = authGuard;
