const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
    {
        // uppercase makes "cis 3339" and "CIS 3339" count as the same course ID
        courseId: { type: String, required: [true, 'Course ID is required'], trim: true, uppercase: true, unique: true },
        courseName: { type: String, required: [true, 'Course name is required'], trim: true }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Course', courseSchema);
