<script setup>
import { ref, computed, onMounted } from 'vue';
import { useCourseStore } from '../stores/courses';
import { useFeedback } from '../composables/useFeedback';
import CourseForm from '../components/CourseForm.vue';
import DataTable from '../components/DataTable.vue';
import StatusMessage from '../components/StatusMessage.vue';

const store = useCourseStore();
const deletingId = ref('');
const { feedback, showSuccess, showError, clearFeedback } = useFeedback();

const columns = [
    { key: 'courseId', label: 'Class ID' },
    { key: 'courseName', label: 'Class Name' }
];

const emptyText = computed(() =>
    store.error ? 'Courses could not be loaded.' : 'No courses have been added yet.'
);

onMounted(store.fetchCourses);

function listCourses() {
    clearFeedback();
    store.fetchCourses();
}

async function remove(course) {
    if (!window.confirm(`Delete course ${course.courseId}? Its enrollments will also be removed.`)) return;

    clearFeedback();
    deletingId.value = course._id;
    try {
        await store.deleteCourse(course._id);
        showSuccess(`Course ${course.courseId} deleted successfully.`);
    } catch (err) {
        showError(err.message);
    } finally {
        deletingId.value = '';
    }
}
</script>

<template>
    <section aria-labelledby="add-course-heading">
        <h1 id="add-course-heading">Add a Course</h1>
        <CourseForm />
    </section>

    <section aria-labelledby="course-list-heading">
        <h2 id="course-list-heading">Courses List</h2>
        <button type="button" :disabled="store.loading" @click="listCourses">List Courses</button>
        <StatusMessage v-bind="feedback" />
        <StatusMessage type="error" :message="store.error" />
        <DataTable
            caption="Courses"
            :columns="columns"
            :rows="store.courses"
            :loading="store.loading"
            :empty-text="emptyText"
            deletable
            :deleting-id="deletingId"
            @delete="remove"
        />
    </section>
</template>
