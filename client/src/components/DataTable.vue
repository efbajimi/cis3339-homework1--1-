<script setup>
import { computed } from 'vue';

const props = defineProps({
    caption: { type: String, required: true },
    // Each column looks like { key: 'name', label: 'Name' }
    columns: { type: Array, required: true },
    rows: { type: Array, required: true },
    loading: { type: Boolean, default: false },
    emptyText: { type: String, required: true },
    deletable: { type: Boolean, default: false },
    deletingId: { type: String, default: '' }
});

defineEmits(['delete']);

const columnCount = computed(() => props.columns.length + (props.deletable ? 1 : 0));
</script>

<template>
    <div class="table-wrapper">
        <table :aria-busy="loading">
            <caption class="visually-hidden">{{ caption }}</caption>
            <thead>
                <tr>
                    <th v-for="column in columns" :key="column.key" scope="col">{{ column.label }}</th>
                    <th v-if="deletable" scope="col">Action</th>
                </tr>
            </thead>
            <tbody>
                <tr v-if="loading">
                    <td :colspan="columnCount" role="status">Loading...</td>
                </tr>
                <tr v-else-if="rows.length === 0">
                    <td :colspan="columnCount">{{ emptyText }}</td>
                </tr>
                <template v-else>
                    <tr v-for="row in rows" :key="row._id">
                        <td v-for="column in columns" :key="column.key">{{ row[column.key] }}</td>
                        <td v-if="deletable">
                            <button
                                type="button"
                                :disabled="deletingId !== ''"
                                :aria-label="`Delete ${row[columns[0].key]}`"
                                @click="$emit('delete', row)"
                            >
                                {{ deletingId === row._id ? 'Deleting...' : 'Delete' }}
                            </button>
                        </td>
                    </tr>
                </template>
            </tbody>
        </table>
    </div>
</template>
