<script setup lang="ts">
import { useFormStore } from '../stores/form';
import FormRenderer from '../components/FormRenderer.vue';

const formStore = useFormStore();
</script>

<template>
  <div class="min-h-[calc(100vh-64px)] bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl mx-auto space-y-8">
      <header class="text-center">
        <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight">Form Preview</h1>
        <p class="mt-2 text-sm text-gray-600">
          This is how your form will look to the end users.
        </p>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <!-- Form Area -->
        <div class="md:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <FormRenderer />
        </div>

        <!-- Data Area -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
          <h2 class="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">Reactive Data</h2>
          <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto shadow-inner">
            <pre class="text-xs text-indigo-300 font-mono leading-relaxed"><code>{{ JSON.stringify(formStore.formData, null, 2) }}</code></pre>
          </div>
          <p class="text-[10px] text-gray-400 italic">
            * Values are updated in real-time as you interact with the form above.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
