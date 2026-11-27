<script setup>
import { ref } from 'vue';
import { useRequiredForm } from '../composables/useRequiredForm';
import FormField from './FormField.vue';

defineProps({ busy: { type: Boolean, default: false } });
const emit = defineEmits(['search', 'show-all']);

const formElement = ref(null);
const { values, errors, validate, reset } = useRequiredForm({ name: 'Student Name' });

async function submit() {
    if (await validate(formElement.value)) {
        emit('search', values.name.trim());
    }
}

function showAll() {
    reset();
    emit('show-all');
}
</script>

<template>
    <form ref="formElement" novalidate @submit.prevent="submit">
        <FormField v-model="values.name" label="Student Name" :error="errors.name" />
        <div class="actions">
            <button type="submit" :disabled="busy">{{ busy ? 'Searching...' : 'Search' }}</button>
            <button type="button" :disabled="busy" @click="showAll">Show All</button>
        </div>
    </form>
</template>
