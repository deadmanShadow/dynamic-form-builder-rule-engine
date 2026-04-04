<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { Toaster } from 'vue-sonner';
import 'vue-sonner/style.css';
import Navbar from './components/Navbar.vue';
import DocsModal from './components/DocsModal.vue';
import { useFormStore } from './stores/form';

const formStore = useFormStore();
const { isDocsOpen } = storeToRefs(formStore);
</script>

<template>
  <div 
    class="antialiased text-gray-900 min-h-screen transition-colors duration-300"
    :class="$route.path === '/' ? 'bg-gray-950' : 'bg-white'"
  >
    <Toaster position="top-center" richColors />
    <Navbar />
    <DocsModal :is-open="isDocsOpen" @close="isDocsOpen = false" />
    <RouterView v-slot="{ Component }">
      <transition 
        name="page" 
        mode="out-in"
      >
        <component :is="Component" />
      </transition>
    </RouterView>
  </div>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: #e2e8f0;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: #cbd5e1;
}
</style>
