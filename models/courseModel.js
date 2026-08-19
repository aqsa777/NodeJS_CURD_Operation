import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
    {
        courseName: {
            type: String,
            required: [true, "Course Name is required"],
            trim: true
        },

        courseCode: {
            type: String,
            required: [true, "Course Code is required"],
            unique: true,
            trim: true,
            uppercase: true
        },

        instructorName: {
            type: String,
            required: [true, "Instructor Name is required"],
            trim: true
        },

        duration: {
            type: Number,
            required: [true, "Duration is required"],
            min: [1, "Duration must be at least 1"]
        },

        fee: {
            type: Number,
            required: [true, "Fee is required"],
            min: [0, "Fee cannot be negative"]
        },

        status: {
            type: String,
            enum: {
                values: ["Active", "Inactive"],
                message: "Status Must be either Active or Inactive"
            },
            default: "Active"
        }
    },
    {
        timestamps: true
    }
);

courseSchema.index({ status: 1 });

const Course = mongoose.model("Course", courseSchema);

export default Course;