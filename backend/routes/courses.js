const express = require('express');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const httpError = require('../utils/httpError');
const checkId = require('../utils/checkId');

const router = express.Router();

// List all courses
router.get('/', async (req, res) => {
    const courses = await Course.find().sort({ courseId: 1 });
    res.json(courses);
});

// Add a course
router.post('/', async (req, res) => {
    const { courseId, courseName } = req.body || {};
    const course = await Course.create({ courseId, courseName });
    res.status(201).json(course);
});

// List the students enrolled in one course
router.get('/:id/students', async (req, res) => {
    checkId(req.params.id, 'course');

    if (!(await Course.exists({ _id: req.params.id }))) {
        throw httpError(404, 'Course not found');
    }

    // populate() replaces each student ID with the full student record
    const enrollments = await Enrollment.find({ course: req.params.id }).populate('student');
    const students = enrollments
        .map((enrollment) => enrollment.student)
        .filter(Boolean)
        .sort((a, b) => a.name.localeCompare(b.name));

    res.json(students);
});

// Delete a course and that course's enrollments
router.delete('/:id', async (req, res) => {
    checkId(req.params.id, 'course');

    const course = await Course.findById(req.params.id);
    if (!course) {
        throw httpError(404, 'Course not found');
    }

    await Enrollment.deleteMany({ course: course._id });
    await course.deleteOne();

    res.json({ message: 'Course deleted successfully', course });
});

module.exports = router;
