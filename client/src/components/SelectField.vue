<script setup>
import { useId } from 'vue';

defineProps({
    label: { type: String, required: true },
    placeholder: { type: String, required: true },
    options: { type: Array, required: true },
    error: { type: String, default: '' },
    disabled: { type: Boolean, default: false }
});

const model = defineModel({ type: String, required: true });
const id = useId();
</script>

<template>
    <div class="field">
        <label :for="id">{{ label }}:</label>
        <select
            :id="id"
            v-model="model"
            :disabled="disabled"
            required
            :aria-invalid="error ? 'true' : 'false'"
            :aria-describedby="error ? `${id}-error` : undefined"
        >
            <option value="">-- {{ placeholder }} --</option>
            <option v-for="option in options" :key="option.value" :value="option.value">
                {{ option.label }}
            </option>
        </select>
        <span v-if="error" :id="`${id}-error`" class="field-error">{{ error }}</span>
    </div>
</template>
