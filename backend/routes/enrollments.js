const express = require('express');
const Student = require('../models/Student');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const httpError = require('../utils/httpError');
const checkId = require('../utils/checkId');

const router = express.Router();

// Enroll a student in a course
// "student" and "course" are the _id values of existing records
router.post('/', async (req, res) => {
    const { student, course } = req.body || {};
    checkId(student, 'student');
    checkId(course, 'course');

    if (!(await Student.exists({ _id: student }))) {
        throw httpError(404, 'Student not found');
    }
    if (!(await Course.exists({ _id: course }))) {
        throw httpError(404, 'Course not found');
    }

    const enrollment = await Enrollment.create({ student, course });
    res.status(201).json(enrollment);
});

module.exports = router;
