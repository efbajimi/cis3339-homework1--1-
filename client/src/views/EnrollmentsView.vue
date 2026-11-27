<script setup>
import { ref, computed, onMounted } from 'vue';
import { useStudentStore } from '../stores/students';
import { useCourseStore } from '../stores/courses';
import EnrollmentForm from '../components/EnrollmentForm.vue';
import CourseRoster from '../components/CourseRoster.vue';
import StatusMessage from '../components/StatusMessage.vue';

const studentStore = useStudentStore();
const courseStore = useCourseStore();
const roster = ref(null);

const loading = computed(() => studentStore.loading || courseStore.loading);
const loadError = computed(() => studentStore.error || courseStore.error);
const missingData = computed(
    () => !loading.value && !loadError.value &&
        (studentStore.students.length === 0 || courseStore.courses.length === 0)
);

function loadChoices() {
    studentStore.fetchStudents();
    courseStore.fetchCourses();
}

onMounted(loadChoices);
</script>

<template>
    <section aria-labelledby="enroll-heading">
        <h1 id="enroll-heading">Enroll Student in Course</h1>
        <p v-if="loading" role="status">Loading students and courses...</p>
        <StatusMessage type="error" :message="loadError" />
        <button v-if="loadError" type="button" @click="loadChoices">Try Again</button>
        <p v-if="missingData">
            Add at least one <RouterLink to="/">student</RouterLink> and one
            <RouterLink to="/courses">course</RouterLink> before enrolling.
        </p>
        <EnrollmentForm @enrolled="(courseId) => roster.refresh(courseId)" />
    </section>

    <section aria-labelledby="roster-heading">
        <h2 id="roster-heading">Students in Course</h2>
        <CourseRoster ref="roster" />
    </section>
</template>
