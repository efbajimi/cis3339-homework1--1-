<script setup>
import { ref } from 'vue';
import { useStudentStore } from '../stores/students';
import { useRequiredForm } from '../composables/useRequiredForm';
import { useFeedback } from '../composables/useFeedback';
import FormField from './FormField.vue';
import StatusMessage from './StatusMessage.vue';

const emit = defineEmits(['added']);

const store = useStudentStore();
const formElement = ref(null);
const saving = ref(false);
const { values, errors, validate, reset } = useRequiredForm({
    name: 'Name',
    studentId: 'ID',
    phone: 'Phone',
    zip: 'Zip'
});
const { feedback, showSuccess, showError, clearFeedback } = useFeedback();

async function submit() {
    clearFeedback();
    if (!(await validate(formElement.value))) return;

    saving.value = true;
    try {
        const student = await store.addStudent({ ...values });
        reset();
        showSuccess(`Student ${student.name} added successfully.`);
        emit('added', student);
    } catch (err) {
        showError(err.message);
    } finally {
        saving.value = false;
    }
}
</script>

<template>
    <form ref="formElement" novalidate @submit.prevent="submit">
        <FormField v-model="values.name" label="Name" :error="errors.name" />
        <FormField v-model="values.studentId" label="ID" :error="errors.studentId" />
        <FormField v-model="values.phone" label="Phone" :error="errors.phone" inputmode="tel" />
        <FormField v-model="values.zip" label="Zip" :error="errors.zip" inputmode="numeric" />
        <button type="submit" :disabled="saving">{{ saving ? 'Adding...' : 'Add Student' }}</button>
        <StatusMessage v-bind="feedback" />
    </form>
</template>
