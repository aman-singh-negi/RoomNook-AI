const { observeError } = require('../utils/metrics')
const { env } = require('../config/config')

module.exports = (err, req, res, next) => {
  const status = err.status || err.statusCode || 500
  const code = err.code || 'INTERNAL_ERROR'
  const message = err.message || 'Something went wrong'
  const errors = err.errors || undefined
  const requestId = req.requestId

  // Log error details
  if (status >= 500) {
    console.error(`[${requestId}] Error:`, {
      code,
      message,
      stack: env.nodeEnv === 'development' ? err.stack : undefined,
      path: req.path,
      method: req.method
    })
  }

  observeError()

  // Don't expose internal error details in production
  const safeMessage = status >= 500 && env.nodeEnv === 'production' 
    ? 'An internal server error occurred' 
    : message

  res.status(status).json({ 
    success: false, 
    code, 
    message: safeMessage, 
    errors, 
    requestId,
    ...(env.nodeEnv === 'development' && { stack: err.stack })
  })
}