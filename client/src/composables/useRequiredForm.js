import { reactive, nextTick } from 'vue';

// Form values plus "this field is required" validation
// fields looks like { name: 'Name', zip: 'Zip' }
export function useRequiredForm(fields) {
    const values = reactive(Object.fromEntries(Object.keys(fields).map((key) => [key, ''])));
    const errors = reactive({});

    async function validate(formElement) {
        for (const [key, label] of Object.entries(fields)) {
            errors[key] = String(values[key]).trim() ? '' : `${label} is required.`;
        }

        const valid = Object.values(errors).every((message) => !message);
        if (!valid) {
            // Move keyboard focus to the first field with a problem
            await nextTick();
            formElement?.querySelector('[aria-invalid="true"]')?.focus();
        }
        return valid;
    }

    function reset() {
        for (const key of Object.keys(fields)) {
            values[key] = '';
            errors[key] = '';
        }
    }

    return { values, errors, validate, reset };
}
