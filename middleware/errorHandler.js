import ApiError from "../utils/ApiError.js"


export const notFound = (req, res, next) => {
    next(new ApiError(404, `Route not found: ${req.originalUrl}`))
}

export const errorHandler = (err, req, res, next) => {
    let error = err;

    if (err.name === "CastError") {
        error = new ApiError(400, `Invalid value for field: ${err.path}`);
    }

    if (err.name === "ValidationError") {
        const message = Object.values(err.errors)
            .map((val) => val.message)
            .join(". ");
        error = new ApiError(400, message);
    }

    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        error = new ApiError(409, `Course with this ${field} already exists`);
    }

    const statusCode = error.statusCode || 500;
    const message = error.message || "Internal Server Error";

    res.status(statusCode).json({
        success: false,
        message,
        ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    });
};