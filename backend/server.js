const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const Student = require('./models/Student');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');
const studentRoutes = require('./routes/students');
const courseRoutes = require('./routes/courses');
const enrollmentRoutes = require('./routes/enrollments');
const errorHandler = require('./middleware/errorHandler');

// Load settings from backend/.env, no matter which folder the server is started from
require('dotenv').config({ path: path.join(__dirname, '.env'), quiet: true });

const app = express();
app.use(express.json());

// Answer with 503 if the database connection is lost
app.use('/api', (req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({ error: 'The database is unavailable. Please try again.' });
    }
    next();
});

app.use('/api/students', studentRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/enrollments', enrollmentRoutes);

// Unknown API routes get a JSON 404
app.use('/api', (req, res) => {
    res.status(404).json({ error: 'API route not found' });
});

// Serve the built Vue app (created by "npm run build")
const distPath = path.join(__dirname, '..', 'client', 'dist');
app.use(express.static(distPath));

// Send index.html for page addresses like /courses, so refreshing them works with Vue Router
app.get('/{*splat}', (req, res) => {
    res.sendFile('index.html', { root: distPath }, (error) => {
        if (error && !res.headersSent) {
            res.status(404).send('The frontend has not been built. Run "npm run build" first.');
        }
    });
});

app.use(errorHandler);

// Connect to MongoDB first, then start the server
const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error('MONGODB_URI is missing from backend/.env');
        }

        await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
        console.log('Connected to MongoDB');

        // Wait for collections and unique indexes to be created before accepting requests
        await Promise.all([Student.init(), Course.init(), Enrollment.init()]);
        console.log('Database models are ready');
    } catch (error) {
        console.error('Could not set up MongoDB. Check that it is running and check backend/.env.');
        console.error(error.message);
        process.exit(1);
    }

    app.listen(PORT, (error) => {
        if (error) {
            console.error('Could not start the server:', error.message);
            process.exit(1);
        }
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}

startServer();
