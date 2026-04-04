<script setup lang="ts">
import { useFormStore } from '../stores/form';
import FieldRenderer from './FieldRenderer.vue';

const formStore = useFormStore();
</script>

<template>
  <div class="space-y-6">
    <div v-if="formStore.fields.length === 0" class="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-gray-200 rounded-lg">
      <svg class="w-12 h-12 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      </svg>
      <p class="text-gray-500 font-medium">Your form is empty</p>
      <p class="text-gray-400 text-sm mt-1">Select a field from the sidebar to start building.</p>
    </div>

    <div v-else class="space-y-4">
      <div
        v-for="field in formStore.fields"
        :key="field.id"
        class="relative group p-4 bg-white border border-gray-100 rounded-lg hover:border-indigo-200 hover:shadow-sm transition-all"
      >
        <!-- Field Actions -->
        <div class="absolute right-4 top-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            @click="formStore.removeField(field.id)"
            class="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
            title="Remove field"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>

        <!-- Field Component -->
        <FieldRenderer :field="field" />
      </div>
    </div>
  </div>
</template>
