// One place for every HTTP request to the Express backend
async function request(path, { method = 'GET', body } = {}) {
    let response;

    try {
        response = await fetch(`/api${path}`, {
            method,
            headers: body ? { 'Content-Type': 'application/json' } : undefined,
            body: body ? JSON.stringify(body) : undefined
        });
    } catch {
        throw new Error('Could not reach the server. Check that it is running.');
    }

    const data = await response.json().catch(() => null);

    if (!response.ok || data === null) {
        const error = new Error(data?.error || 'The server did not respond correctly. Please try again.');
        error.status = response.status;
        throw error;
    }

    return data;
}

export const api = {
    getStudents: (name = '') => request(name ? `/students?name=${encodeURIComponent(name)}` : '/students'),
    addStudent: (student) => request('/students', { method: 'POST', body: student }),
    deleteStudent: (id) => request(`/students/${id}`, { method: 'DELETE' }),
    getCourses: () => request('/courses'),
    addCourse: (course) => request('/courses', { method: 'POST', body: course }),
    deleteCourse: (id) => request(`/courses/${id}`, { method: 'DELETE' }),
    getCourseStudents: (id) => request(`/courses/${id}/students`),
    enroll: (student, course) => request('/enrollments', { method: 'POST', body: { student, course } })
};
