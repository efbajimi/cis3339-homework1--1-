const duplicateMessages = {
    studentId: 'A student with that student ID already exists',
    courseId: 'A course with that course ID already exists',
    student: 'That student is already enrolled in this course'
};

// Turns errors from any route into a JSON response with the right status code
function errorHandler(error, req, res, next) {
    if (res.headersSent) {
        return next(error);
    }

    // 11000 is MongoDB's code for breaking a unique index
    if (error.code === 11000) {
        const field = Object.keys(error.keyPattern || {})[0];
        return res.status(409).json({ error: duplicateMessages[field] || 'That record already exists' });
    }

    if (error.name === 'ValidationError') {
        const message = Object.values(error.errors)
            .map((item) => (item.name === 'CastError' ? `Invalid value for ${item.path}` : item.message))
            .join(', ');
        return res.status(400).json({ error: message });
    }

    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'The request body is not valid JSON' });
    }

    if (error.status && error.status < 500) {
        return res.status(error.status).json({ error: error.message });
    }

    console.error(error);

    if (['MongoNetworkError', 'MongoServerSelectionError', 'MongooseServerSelectionError'].includes(error.name)) {
        return res.status(503).json({ error: 'The database is unavailable. Please try again.' });
    }

    res.status(500).json({ error: 'Internal server error' });
}

module.exports = errorHandler;
