import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import { api } from '../api/client';

// Student list shared by the Students and Enrollments pages
export const useStudentStore = defineStore('students', () => {
    const students = ref([]);
    const loading = ref(false);
    const error = ref('');

    const options = computed(() =>
        students.value.map((s) => ({ value: s._id, label: `${s.name} (${s.studentId})` }))
    );

    async function fetchStudents() {
        loading.value = true;
        error.value = '';
        try {
            students.value = await api.getStudents();
        } catch (err) {
            error.value = err.message;
        } finally {
            loading.value = false;
        }
    }

    async function addStudent(student) {
        const created = await api.addStudent(student);
        students.value = [...students.value, created].sort((a, b) => a.name.localeCompare(b.name));
        return created;
    }

    async function deleteStudent(id) {
        await api.deleteStudent(id);
        students.value = students.value.filter((s) => s._id !== id);
    }

    return { students, loading, error, options, fetchStudents, addStudent, deleteStudent };
});
