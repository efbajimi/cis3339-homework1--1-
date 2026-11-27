<script setup>
import { useId } from 'vue';

defineProps({
    label: { type: String, required: true },
    error: { type: String, default: '' },
    inputmode: { type: String, default: 'text' }
});

const model = defineModel({ type: String, required: true });
const id = useId();
</script>

<template>
    <div class="field">
        <label :for="id">{{ label }}:</label>
        <input
            :id="id"
            v-model="model"
            type="text"
            :inputmode="inputmode"
            required
            :aria-invalid="error ? 'true' : 'false'"
            :aria-describedby="error ? `${id}-error` : undefined"
        >
        <span v-if="error" :id="`${id}-error`" class="field-error">{{ error }}</span>
    </div>
</template>
