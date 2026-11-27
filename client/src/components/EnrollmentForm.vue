<script setup>
import { ref } from 'vue';
import { api } from '../api/client';
import { useStudentStore } from '../stores/students';
import { useCourseStore } from '../stores/courses';
import { useRequiredForm } from '../composables/useRequiredForm';
import { useFeedback } from '../composables/useFeedback';
import SelectField from './SelectField.vue';
import StatusMessage from './StatusMessage.vue';

const emit = defineEmits(['enrolled']);

const studentStore = useStudentStore();
const courseStore = useCourseStore();
const formElement = ref(null);
const saving = ref(false);
const { values, errors, validate, reset } = useRequiredForm({ student: 'Student', course: 'Course' });
const { feedback, showSuccess, showError, clearFeedback } = useFeedback();

async function submit() {
    clearFeedback();
    if (!(await validate(formElement.value))) return;

    saving.value = true;
    const courseId = values.course;
    try {
        await api.enroll(values.student, courseId);
        reset();
        showSuccess('Student enrolled successfully.');
        emit('enrolled', courseId);
    } catch (err) {
        showError(err.message);
        // A record may have been deleted elsewhere, so reload the choices
        if (err.status === 404) {
            reset();
            studentStore.fetchStudents();
            courseStore.fetchCourses();
        }
    } finally {
        saving.value = false;
    }
}
</script>

<template>
    <form ref="formElement" novalidate @submit.prevent="submit">
        <SelectField
            v-model="values.student"
            label="Select Student"
            placeholder="Select Student"
            :options="studentStore.options"
            :disabled="studentStore.loading"
            :error="errors.student"
        />
        <SelectField
            v-model="values.course"
            label="Select Course"
            placeholder="Select Course"
            :options="courseStore.options"
            :disabled="courseStore.loading"
            :error="errors.course"
        />
        <button type="submit" :disabled="saving">{{ saving ? 'Enrolling...' : 'Enroll Student' }}</button>
        <StatusMessage v-bind="feedback" />
    </form>
</template>
