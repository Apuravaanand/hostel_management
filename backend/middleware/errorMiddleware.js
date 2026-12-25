export const notFoundHandler = (req, res) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.method} ${req.originalUrl}`,
    });
};

export const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    console.error(`[Backend Error] ${req.method} ${req.originalUrl} - Status: ${statusCode} - Message: ${err.message}`, err.stack || '');
    res.status(statusCode).json({
        success: false,
        message: err.message || 'Internal server error',
    });
};