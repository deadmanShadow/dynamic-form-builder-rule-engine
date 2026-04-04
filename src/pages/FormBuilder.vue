<script setup lang="ts">
import FormSidebar from '../components/FormSidebar.vue';
import FormCanvas from '../components/FormCanvas.vue';
import FieldProperties from '../components/FieldProperties.vue';
import { useFormStore } from '../stores/form';

const formStore = useFormStore();
</script>

<template>
  <div class="flex h-[calc(100vh-64px)] overflow-hidden bg-gray-50">
    <!-- Left Sidebar: Elements -->
    <aside class="w-72 flex-shrink-0 border-r border-gray-200 bg-white overflow-y-auto shadow-sm z-10">
      <FormSidebar />
    </aside>

    <!-- Main Content: Canvas -->
    <main class="flex-grow p-8 overflow-y-auto">
      <div class="max-w-2xl mx-auto">
        <header class="mb-8 flex justify-between items-end">
          <div>
            <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight">Form Builder</h1>
            <p class="mt-2 text-sm text-gray-600">
              Drag and drop or click fields from the sidebar to add them to your form.
            </p>
          </div>
          <button
            @click="formStore.clearForm"
            v-if="formStore.fields.length > 0"
            class="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors border border-red-100"
          >
            Clear All
          </button>
        </header>

        <section class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 min-h-[500px]">
          <FormCanvas />
        </section>
      </div>
    </main>

    <!-- Right Sidebar: Properties -->
    <aside class="w-80 flex-shrink-0 border-l border-gray-200 bg-white overflow-y-auto shadow-sm z-10">
      <FieldProperties />
    </aside>
  </div>
</template>
