// middlewares/errorHandler.js

// 404 Error Handler - when route is not found
const notFoundHandler = (req, res, next) => {
    const error = new Error(`Not Found - ${req.originalUrl}`);
    error.status = 404;
    next(error);
};

// Global Error Handler - catches all errors
const globalErrorHandler = (err, req, res, next) => {
    const statusCode = err.status || err.statusCode || 500;
    const message = err.message || 'Internal Server Error';
    
    // Log error details for debugging
    console.error('Error occurred:', {
        message: message,
        status: statusCode,
        stack: err.stack,
        url: req.originalUrl,
        method: req.method,
        ip: req.ip,
        userAgent: req.get('User-Agent')
    });

    // Check if it's an AJAX request (for API calls)
    if (req.xhr || req.headers.accept.indexOf('json') > -1) {
        // Return JSON error for AJAX requests
        return res.status(statusCode).json({
            success: false,
            message: message,
            error: process.env.NODE_ENV === 'production' ? {} : err.stack
        });
    }

    // Render error page for regular page requests
    res.status(statusCode).render('error', {
        title: 'Error',
        message: message,
        statusCode: statusCode,
        error: process.env.NODE_ENV === 'production' ? {} : err
    });
};

// Database Connection Error Handler
const dbErrorHandler = (err) => {
    console.error('Database connection error:', err.message);
    process.exit(1);
};

// Unhandled Promise Rejection Handler
const unhandledRejectionHandler = (reason, promise) => {
    console.error('Unhandled Promise Rejection at:', promise, 'reason:', reason);
    // Close server gracefully
    process.exit(1);
};

// Uncaught Exception Handler
const uncaughtExceptionHandler = (err) => {
    console.error('Uncaught Exception:', err.message);
    console.error(err.stack);
    // Close server gracefully
    process.exit(1);
};

// Validation Error Handler for Mongoose
const validationErrorHandler = (err, req, res, next) => {
    if (err.name === 'ValidationError') {
        const errors = Object.values(err.errors).map(e => e.message);
        const message = `Validation Error: ${errors.join(', ')}`;
        
        if (req.xhr || req.headers.accept.indexOf('json') > -1) {
            return res.status(400).json({
                success: false,
                message: message,
                errors: errors
            });
        }
        
        return res.status(400).render('error', {
            title: 'Validation Error',
            message: message,
            statusCode: 400
        });
    }
    next(err);
};

// Cast Error Handler for Mongoose (invalid ObjectId)
const castErrorHandler = (err, req, res, next) => {
    if (err.name === 'CastError') {
        const message = `Resource not found. Invalid ${err.path}: ${err.value}`;
        
        if (req.xhr || req.headers.accept.indexOf('json') > -1) {
            return res.status(404).json({
                success: false,
                message: message
            });
        }
        
        return res.status(404).render('error', {
            title: 'Resource Not Found',
            message: message,
            statusCode: 404
        });
    }
    next(err);
};

// Duplicate Key Error Handler for Mongoose
const duplicateKeyErrorHandler = (err, req, res, next) => {
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        const value = err.keyValue[field];
        const message = `Duplicate field value: ${field} = "${value}". Please use another value.`;
        
        if (req.xhr || req.headers.accept.indexOf('json') > -1) {
            return res.status(400).json({
                success: false,
                message: message
            });
        }
        
        return res.status(400).render('error', {
            title: 'Duplicate Entry',
            message: message,
            statusCode: 400
        });
    }
    next(err);
};

module.exports = {
    notFoundHandler,
    globalErrorHandler,
    dbErrorHandler,
    unhandledRejectionHandler,
    uncaughtExceptionHandler,
    validationErrorHandler,
    castErrorHandler,
    duplicateKeyErrorHandler
};