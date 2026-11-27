import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import { api } from '../api/client';

// Course list shared by the Courses and Enrollments pages
export const useCourseStore = defineStore('courses', () => {
    const courses = ref([]);
    const loading = ref(false);
    const error = ref('');

    const options = computed(() =>
        courses.value.map((c) => ({ value: c._id, label: `${c.courseName} (${c.courseId})` }))
    );

    async function fetchCourses() {
        loading.value = true;
        error.value = '';
        try {
            courses.value = await api.getCourses();
        } catch (err) {
            error.value = err.message;
        } finally {
            loading.value = false;
        }
    }

    async function addCourse(course) {
        const created = await api.addCourse(course);
        courses.value = [...courses.value, created].sort((a, b) => a.courseId.localeCompare(b.courseId));
        return created;
    }

    async function deleteCourse(id) {
        await api.deleteCourse(id);
        courses.value = courses.value.filter((c) => c._id !== id);
    }

    return { courses, loading, error, options, fetchCourses, addCourse, deleteCourse };
});
