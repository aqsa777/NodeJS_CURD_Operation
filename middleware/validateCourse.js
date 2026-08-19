import ApiError from "../utils/ApiError";



const ALLOWD_STATUS = ['Active', 'Inactive'];

export const validateCreateCourse = (req, res, next) => {

    const { courseName, courseCode, instructorName, duration, fee, status } = req.body;

    const errors = [];

    if (!courseName || typeof courseName !== 'string' || !courseName.trim()) {
        errors.push("courseName is Required")

    }

    if (!courseCode || typeof courseCode !== 'string' || !courseCode.trim()) {
        errors.push("courseName is Required")

    }

    if (!instructorName || typeof instructorName !== 'string' || !instructorName.trim()) {
        errors.push("courseName is Required")

    }
    if (duration === undefined || duration === null || isNaN(Number(duration)) || Number(duration) <= 0) {
        errors.push("duration is required ");
    }

    if (fee === undefined || fee === null || isNaN(Number(fee)) || Number(fee) < 0) {
        errors.push("fee is required ");
    }

    if (status !== undefined && !ALLOWD_STATUS.includes(status)) {
        errors.push(`status must be on of : ${ALLOWD_STATUS.join(", ")}`)
    }

    if (errors.length > 0) {
        return next(new ApiError(400, errors.join(". ")))
    }
    next();
}


export const validateUpdateCourse = (req, res, next) => {
    const { courseName, courseCode, instructorName, duration, fee, status } = req.body;
    const errors = [];

    if (Object.keys(req.body).length === 0) {
        return next(new ApiError(400, "Request body cannot be empty"));
    }

    if (courseName !== undefined && (typeof courseName !== "string" || !courseName.trim())) {
        errors.push("courseName must be a non-empty string");
    }

    if (courseCode !== undefined && (typeof courseCode !== "string" || !courseCode.trim())) {
        errors.push("courseCode must be a non-empty string");
    }

    if (instructorName !== undefined && (typeof instructorName !== "string" || !instructorName.trim())) {
        errors.push("instructorName must be a non-empty string");
    }

    if (duration !== undefined && (isNaN(Number(duration)) || Number(duration) <= 0)) {
        errors.push("duration must be a positive number");
    }

    if (fee !== undefined && (isNaN(Number(fee)) || Number(fee) < 0)) {
        errors.push("fee must be a non-negative number");
    }

    if (status !== undefined && !ALLOWED_STATUS.includes(status)) {
        errors.push(`status must be one of: ${ALLOWED_STATUS.join(", ")}`);
    }

    if (errors.length > 0) {
        return next(new ApiError(400, errors.join(". ")));
    }

    next();
};