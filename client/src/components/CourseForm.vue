<script setup>
import { ref } from 'vue';
import { useCourseStore } from '../stores/courses';
import { useRequiredForm } from '../composables/useRequiredForm';
import { useFeedback } from '../composables/useFeedback';
import FormField from './FormField.vue';
import StatusMessage from './StatusMessage.vue';

const store = useCourseStore();
const formElement = ref(null);
const saving = ref(false);
const { values, errors, validate, reset } = useRequiredForm({
    courseId: 'Class ID',
    courseName: 'Class Name'
});
const { feedback, showSuccess, showError, clearFeedback } = useFeedback();

async function submit() {
    clearFeedback();
    if (!(await validate(formElement.value))) return;

    saving.value = true;
    try {
        const course = await store.addCourse({ ...values });
        reset();
        showSuccess(`Course ${course.courseId} added successfully.`);
    } catch (err) {
        showError(err.message);
    } finally {
        saving.value = false;
    }
}
</script>

<template>
    <form ref="formElement" novalidate @submit.prevent="submit">
        <FormField v-model="values.courseId" label="Class ID" :error="errors.courseId" />
        <FormField v-model="values.courseName" label="Class Name" :error="errors.courseName" />
        <button type="submit" :disabled="saving">{{ saving ? 'Adding...' : 'Add Course' }}</button>
        <StatusMessage v-bind="feedback" />
    </form>
</template>
