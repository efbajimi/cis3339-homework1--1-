<script setup>
import NavBar from './components/NavBar.vue';
</script>

<template>
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <NavBar />
    <main id="main-content" tabindex="-1">
        <RouterView />
    </main>
</template>
