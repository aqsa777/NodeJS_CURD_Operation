
import mongoose from "mongoose";
import Course from "../models/courseModel.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

// CREATE COURSE
export const createCourse = asyncHandler(async (req, res) => {
    const {
        courseName,
        courseCode,
        instructorName,
        duration,
        fee,
        status
    } = req.body;

    if (!courseName || !courseCode) {
        throw new ApiError(400, "courseName and courseCode are required");
    }

    const existingCourse = await Course.findOne({ courseCode });

    if (existingCourse) {
        throw new ApiError(409, "Course Code already exists");
    }

    const course = await Course.create({
        courseName,
        courseCode,
        instructorName,
        duration,
        fee,
        status
    });

    res.status(201).json({
        success: true,
        message: "Course created successfully",
        data: course
    });
});


// GET ALL COURSES
export const getCourses = asyncHandler(async (req, res) => {
    const courses = await Course.find().sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        count: courses.length,
        data: courses
    });
});


// GET SINGLE COURSE
export const getCourse = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, `Invalid course id: ${id}`);
    }

    const course = await Course.findById(id);

    if (!course) {
        throw new ApiError(404, `Course not found with id: ${id}`);
    }

    res.status(200).json({
        success: true,
        data: course
    });
});


// UPDATE COURSE
export const updateCourse = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, `Invalid course id: ${id}`);
    }

    const course = await Course.findByIdAndUpdate(
        id,
        req.body,
        {
            new: true,
            runValidators: true
        }
    );

    if (!course) {
        throw new ApiError(404, `Course not found with id: ${id}`);
    }

    res.status(200).json({
        success: true,
        message: "Course updated successfully",
        data: course
    });
});


// DELETE COURSE
export const deleteCourse = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(400, `Invalid course id: ${id}`);
    }

    const course = await Course.findByIdAndDelete(id);

    if (!course) {
        throw new ApiError(404, `Course not found with id: ${id}`);
    }

    res.status(200).json({
        success: true,
        message: "Course deleted successfully"
    });
});

