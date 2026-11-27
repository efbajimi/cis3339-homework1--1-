<script setup>
import { ref, computed, onMounted } from 'vue';
import { api } from '../api/client';
import { useStudentStore } from '../stores/students';
import { useFeedback } from '../composables/useFeedback';
import StudentSearch from '../components/StudentSearch.vue';
import StudentForm from '../components/StudentForm.vue';
import DataTable from '../components/DataTable.vue';
import StatusMessage from '../components/StatusMessage.vue';

const store = useStudentStore();
// null means "show everyone"; an array holds search results
const searchResults = ref(null);
const searching = ref(false);
const deletingId = ref('');
const { feedback, showSuccess, showError, clearFeedback } = useFeedback();

const columns = [
    { key: 'name', label: 'Name' },
    { key: 'studentId', label: 'ID' },
    { key: 'phone', label: 'Phone' },
    { key: 'zip', label: 'Zip' }
];

const rows = computed(() => searchResults.value ?? store.students);
const emptyText = computed(() => {
    if (searchResults.value) return 'No students match your search.';
    return store.error ? 'Students could not be loaded.' : 'No students have been added yet.';
});

onMounted(store.fetchStudents);

async function search(name) {
    clearFeedback();
    searching.value = true;
    try {
        searchResults.value = await api.getStudents(name);
        if (searchResults.value.length === 0) {
            showError('Cannot find the student.');
        } else {
            showSuccess(`Found ${searchResults.value.length} matching student(s).`);
        }
    } catch (err) {
        showError(err.message);
    } finally {
        searching.value = false;
    }
}

function showAll() {
    searchResults.value = null;
    clearFeedback();
    store.fetchStudents();
}

async function remove(student) {
    if (!window.confirm(`Delete student ${student.name}? Their enrollments will also be removed.`)) return;

    clearFeedback();
    deletingId.value = student._id;
    try {
        await store.deleteStudent(student._id);
        if (searchResults.value) {
            searchResults.value = searchResults.value.filter((s) => s._id !== student._id);
        }
        showSuccess(`Student ${student.name} deleted successfully.`);
    } catch (err) {
        showError(err.message);
    } finally {
        deletingId.value = '';
    }
}
</script>

<template>
    <section aria-labelledby="search-heading">
        <h1 id="search-heading">Search for a Student</h1>
        <StudentSearch :busy="searching" @search="search" @show-all="showAll" />
    </section>

    <section aria-labelledby="add-heading">
        <h1 id="add-heading">Add a Student</h1>
        <StudentForm @added="showAll" />
    </section>

    <section aria-labelledby="result-heading">
        <h2 id="result-heading">Result:</h2>
        <StatusMessage v-bind="feedback" />
        <StatusMessage type="error" :message="store.error" />
        <DataTable
            caption="Students"
            :columns="columns"
            :rows="rows"
            :loading="searching || (!searchResults && store.loading)"
            :empty-text="emptyText"
            deletable
            :deleting-id="deletingId"
            @delete="remove"
        />
    </section>
</template>
