import { reactive } from 'vue';

// A success or error message that a component can show
export function useFeedback() {
    const feedback = reactive({ type: 'success', message: '' });

    function set(type, message) {
        feedback.type = type;
        feedback.message = message;
    }

    return {
        feedback,
        showSuccess: (message) => set('success', message),
        showError: (message) => set('error', message),
        clearFeedback: () => set('success', '')
    };
}
