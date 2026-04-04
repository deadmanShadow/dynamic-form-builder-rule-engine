<script setup lang="ts">
import { onMounted, ref } from 'vue';
import FormSidebar from '../components/FormSidebar.vue';
import FormCanvas from '../components/FormCanvas.vue';
import FormSettingsSidebar from '../components/FormSettingsSidebar.vue';
import { useFormStore } from '../stores/form';
import gsap from 'gsap';

const formStore = useFormStore();
const isLoading = ref(true);

const handleImport = (e: Event) => {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      formStore.importSchema(content);
    };
    reader.readAsText(file);
  }
};

onMounted(() => {
  // Simulate initial load for smoothness
  setTimeout(() => {
    isLoading.value = false;
    
    gsap.from('.sidebar-left', { x: -50, opacity: 0, duration: 0.8, ease: 'power3.out' });
    gsap.from('.sidebar-right', { x: 50, opacity: 0, duration: 0.8, ease: 'power3.out' });
    gsap.from('.canvas-main', { y: 30, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.2 });
  }, 300);
});
</script>

<template>
  <div class="flex flex-col lg:flex-row h-screen lg:h-[calc(100vh-80px)] overflow-hidden bg-gray-50/50">
    <!-- Left Sidebar -->
    <aside class="sidebar-left w-full lg:w-80 flex-shrink-0 border-b lg:border-b-0 lg:border-r border-gray-100 bg-white overflow-y-auto z-10 flex flex-col max-h-[40vh] lg:max-h-full">
      <div class="flex-grow">
        <FormSidebar />
      </div>
      
      <div class="p-6 border-t border-gray-50 bg-gray-50/30 space-y-3 hidden lg:block">
        <button 
          @click="formStore.exportSchema"
          class="w-full py-3 text-[10px] font-black uppercase tracking-widest text-gray-500 bg-white border border-gray-200 rounded-2xl hover:bg-gray-50 flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95"
        >
          Export Schema
        </button>
        <label class="w-full py-3 text-[10px] font-black uppercase tracking-widest text-white bg-gray-900 rounded-2xl hover:bg-black flex items-center justify-center gap-2 shadow-lg shadow-gray-100 transition-all cursor-pointer active:scale-95">
          Import Schema
          <input type="file" accept=".json" class="hidden" @change="handleImport" />
        </label>
      </div>
    </aside>

    <!-- Main Canvas -->
    <main class="canvas-main flex-grow p-4 sm:p-10 overflow-y-auto">
      <div class="max-w-3xl mx-auto">
        <header class="mb-8 sm:mb-12 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest mb-4">
              <span class="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
              Live Canvas
            </div>
            <div class="flex items-baseline gap-1">
              <span class="text-3xl sm:text-4xl font-black text-gray-900 tracking-tighter">Zyn</span>
              <span class="text-3xl sm:text-4xl font-light italic text-indigo-600 tracking-tight">form</span>
              <span class="text-3xl sm:text-4xl font-black text-gray-900 ml-3 tracking-tight">Builder</span>
            </div>
          </div>
          <button
            @click="formStore.clearForm"
            v-if="formStore.fields.length > 0"
            class="px-6 py-2.5 text-[10px] font-black uppercase tracking-widest text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-all border border-red-100"
          >
            Reset All
          </button>
        </header>

        <section class="bg-white rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl shadow-gray-200/50 border border-gray-100 p-6 sm:p-10 min-h-[400px] sm:min-h-[600px] relative">
          <FormCanvas />
        </section>
      </div>
    </main>

    <!-- Right Sidebar -->
    <aside class="sidebar-right w-full lg:w-[400px] flex-shrink-0 border-t lg:border-t-0 lg:border-l border-gray-100 bg-white overflow-y-auto z-10 max-h-[50vh] lg:max-h-full">
      <FormSettingsSidebar />
    </aside>

    <!-- Mobile Footer Actions -->
    <div class="lg:hidden fixed bottom-0 left-0 w-full p-4 bg-white border-t border-gray-100 flex gap-3 z-50 shadow-2xl">
      <button 
        @click="formStore.exportSchema"
        class="flex-1 py-3 text-[10px] font-black uppercase tracking-widest text-gray-500 bg-white border border-gray-200 rounded-xl"
      >
        Export
      </button>
      <label class="flex-1 py-3 text-[10px] font-black uppercase tracking-widest text-white bg-gray-900 rounded-xl flex items-center justify-center cursor-pointer">
        Import
        <input type="file" accept=".json" class="hidden" @change="handleImport" />
      </label>
    </div>
  </div>
</template>
