const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode !== 200 ? res.statusCode : 500;
  
  if (err.name === 'ValidationError') {
    statusCode = 400;
  } else if (err.name === 'UnauthorizedError') {
    statusCode = 401;
  }

  res.status(statusCode).json({
    error: {
      message: err.message || 'Internal Server Error'
      // stack is not exposed as per requirements
    }
  });
};

module.exports = errorHandler;
