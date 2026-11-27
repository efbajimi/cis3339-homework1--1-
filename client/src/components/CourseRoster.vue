<script setup>
import { ref, computed, watch } from 'vue';
import { api } from '../api/client';
import { useCourseStore } from '../stores/courses';
import { useFeedback } from '../composables/useFeedback';
import SelectField from './SelectField.vue';
import DataTable from './DataTable.vue';
import StatusMessage from './StatusMessage.vue';

const courseStore = useCourseStore();
const selectedCourse = ref('');
const students = ref([]);
const loadedCourse = ref('');
const loading = ref(false);
const selectError = ref('');
const { feedback, showError, clearFeedback } = useFeedback();

const columns = [
    { key: 'name', label: 'Name' },
    { key: 'studentId', label: 'ID' },
    { key: 'phone', label: 'Phone' },
    { key: 'zip', label: 'Zip' }
];

const emptyText = computed(() =>
    loadedCourse.value ? 'No students are enrolled in this course.' : 'Select a course to see its students.'
);

// Lets us ignore a slow reply for a course that is no longer selected
let latestRequest = 0;

async function loadStudents() {
    const courseId = selectedCourse.value;
    const requestNumber = ++latestRequest;
    students.value = [];
    loadedCourse.value = '';
    selectError.value = '';
    clearFeedback();

    if (!courseId) {
        loading.value = false;
        return;
    }

    loading.value = true;
    try {
        const result = await api.getCourseStudents(courseId);
        if (requestNumber !== latestRequest) return;
        students.value = result;
        loadedCourse.value = courseId;
    } catch (err) {
        if (requestNumber === latestRequest) showError(err.message);
    } finally {
        if (requestNumber === latestRequest) loading.value = false;
    }
}

function submit() {
    if (!selectedCourse.value) {
        selectError.value = 'Course is required.';
        return;
    }
    loadStudents();
}

// Show the roster as soon as a different course is selected
watch(selectedCourse, loadStudents);

// The parent calls this after a new enrollment
function refresh(courseId) {
    if (courseId === selectedCourse.value) loadStudents();
}

defineExpose({ refresh });
</script>

<template>
    <form novalidate @submit.prevent="submit">
        <SelectField
            v-model="selectedCourse"
            label="Select Course"
            placeholder="Select Course"
            :options="courseStore.options"
            :disabled="courseStore.loading"
            :error="selectError"
        />
        <button type="submit" :disabled="loading">List Students</button>
    </form>
    <StatusMessage v-bind="feedback" />
    <DataTable
        caption="Students in the selected course"
        :columns="columns"
        :rows="students"
        :loading="loading"
        :empty-text="emptyText"
    />
</template>
