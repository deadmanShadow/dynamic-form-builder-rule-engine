<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useFormStore } from '../stores/form';
import FormRenderer from '../components/FormRenderer.vue';
import LoadingOverlay from '../components/LoadingOverlay.vue';
import DocsModal from '../components/DocsModal.vue';
import gsap from 'gsap';

const formStore = useFormStore();
const isLoading = ref(true);
const isDocsOpen = ref(false);

onMounted(() => {
  setTimeout(() => {
    isLoading.value = false;
    gsap.from('.preview-header', { y: -20, opacity: 0, duration: 0.8, ease: 'power3.out' });
    gsap.from('.preview-content', { y: 30, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.2 });
  }, 500);
});
</script>

<template>
  <div class="min-h-[calc(100vh-80px)] bg-gray-50/30 py-16 px-6 lg:px-8 relative">
    <LoadingOverlay v-if="isLoading" />
    <DocsModal :is-open="isDocsOpen" @close="isDocsOpen = false" />
    
    <div class="max-w-6xl mx-auto space-y-12">
      <header class="preview-header text-center max-w-2xl mx-auto">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest mb-6">
          <span class="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
          User Perspective
        </div>
        <div class="flex items-baseline justify-center gap-1 mb-4">
          <span class="text-5xl font-black text-gray-900 tracking-tighter">Zyn</span>
          <span class="text-5xl font-light italic text-indigo-600 tracking-tight">form</span>
          <span class="text-5xl font-black text-gray-900 ml-4 tracking-tight">Preview</span>
        </div>
        <p class="text-lg text-gray-500 font-medium">
          Experience exactly how your end-users will interact with your dynamic, rule-driven form.
        </p>
      </header>

      <div class="preview-content grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <!-- Form Area -->
        <div class="lg:col-span-8">
          <FormRenderer />
        </div>

        <!-- Data Area -->
        <div class="lg:col-span-4 sticky top-32 space-y-6">
          <div class="bg-white rounded-[2rem] shadow-2xl shadow-indigo-50/50 border border-gray-100 p-8 overflow-hidden relative group">
            <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <svg class="w-24 h-24 text-indigo-600" fill="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14H11V21L20 10H13Z"/></svg>
            </div>
            
            <h2 class="text-xs font-black text-gray-900 uppercase tracking-widest border-b border-gray-50 pb-6 mb-6 flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-green-500"></span>
              Reactive State
            </h2>
            
            <div class="bg-gray-950 rounded-2xl p-6 overflow-x-auto shadow-inner border border-white/5">
              <pre class="text-xs text-indigo-300 font-mono leading-relaxed whitespace-pre-wrap"><code>{{ JSON.stringify(formStore.formData, null, 2) }}</code></pre>
            </div>
            
            <div class="mt-8 pt-6 border-t border-gray-50">
              <div class="flex items-center gap-3 text-gray-400">
                <div class="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                <p class="text-[10px] font-bold uppercase tracking-wider leading-relaxed">
                  Values are updated in real-time <br/> as rules are evaluated.
                </p>
              </div>
            </div>
          </div>

          <!-- Help Card -->
          <div class="bg-indigo-600 rounded-[2rem] p-8 text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
            <div class="relative z-10">
              <h3 class="text-lg font-black mb-2 uppercase tracking-tight">Need help?</h3>
              <p class="text-sm text-indigo-100 font-medium mb-6">Check out our guide on how to build complex multi-step forms with logic.</p>
              <button 
                @click="isDocsOpen = true"
                class="w-full py-3 bg-white text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:bg-indigo-50 transition-all active:scale-95"
              >
                Documentation
              </button>
            </div>
            <!-- Decorative circle -->
            <div class="absolute -bottom-12 -right-12 w-32 h-32 bg-indigo-500 rounded-full blur-2xl opacity-50"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
