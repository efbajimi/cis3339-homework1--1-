import { createRouter, createWebHistory } from 'vue-router';
import StudentsView from '../views/StudentsView.vue';
import CoursesView from '../views/CoursesView.vue';
import EnrollmentsView from '../views/EnrollmentsView.vue';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', name: 'students', component: StudentsView, meta: { title: 'Students' } },
        { path: '/courses', name: 'courses', component: CoursesView, meta: { title: 'Courses' } },
        { path: '/enrollments', name: 'enrollments', component: EnrollmentsView, meta: { title: 'Enrollments' } },
        // Unknown addresses go back to the Students page
        { path: '/:pathMatch(.*)*', redirect: '/' }
    ]
});

router.afterEach((to) => {
    document.title = `${to.meta.title} | Student Management System`;
});

export default router;
