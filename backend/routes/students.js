const express = require('express');
const Student = require('../models/Student');
const Enrollment = require('../models/Enrollment');
const httpError = require('../utils/httpError');
const checkId = require('../utils/checkId');

const router = express.Router();

// List all students, or search by name: /api/students?name=john
router.get('/', async (req, res) => {
    const filter = {};
    const name = typeof req.query.name === 'string' ? req.query.name.trim() : '';

    if (name) {
        // Escape special characters so the search text is matched literally
        const safeName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        filter.name = { $regex: safeName, $options: 'i' };
    }

    const students = await Student.find(filter).sort({ name: 1 });
    res.json(students);
});

// Add a student
router.post('/', async (req, res) => {
    const { name, studentId, phone, zip } = req.body || {};
    const student = await Student.create({ name, studentId, phone, zip });
    res.status(201).json(student);
});

// Delete a student and that student's enrollments
router.delete('/:id', async (req, res) => {
    checkId(req.params.id, 'student');

    const student = await Student.findById(req.params.id);
    if (!student) {
        throw httpError(404, 'Student not found');
    }

    await Enrollment.deleteMany({ student: student._id });
    await student.deleteOne();

    res.json({ message: 'Student deleted successfully', student });
});

module.exports = router;
