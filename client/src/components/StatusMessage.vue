<script setup>
defineProps({
    type: { type: String, default: 'success' },
    message: { type: String, default: '' }
});
</script>

<template>
    <!-- The wrapper stays on the page so screen readers announce new messages -->
    <div :role="type === 'error' ? 'alert' : 'status'">
        <p v-if="message" class="message" :class="`message-${type}`">{{ message }}</p>
    </div>
</template>
