<script setup lang="ts">
import { useFormStore } from '../stores/form';

const formStore = useFormStore();

const addStep = () => {
  formStore.addStep();
};

const removeStep = (id: string) => {
  if (confirm('Are you sure? All fields in this step will be moved to Step 1.')) {
    formStore.removeStep(id);
  }
};
</script>

<template>
  <div class="p-6 space-y-6">
    <div class="flex justify-between items-center">
      <h2 class="text-lg font-bold text-gray-900 tracking-tight">Form Steps</h2>
      <button
        @click="addStep"
        class="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 px-2 py-1 bg-indigo-50 rounded transition-colors"
      >
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" />
        </svg>
        Add Step
      </button>
    </div>

    <div class="space-y-3">
      <div 
        v-for="(step, index) in formStore.sortedSteps" 
        :key="step.id"
        class="p-4 bg-gray-50 border border-gray-200 rounded-xl relative group"
      >
        <div class="flex items-center gap-3">
          <div class="w-6 h-6 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">
            {{ index + 1 }}
          </div>
          <input 
            v-model="step.title"
            class="bg-transparent border-none focus:ring-0 font-semibold text-gray-900 text-sm flex-1"
          />
          <button
            v-if="formStore.steps.length > 1"
            @click="removeStep(step.id)"
            class="text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
        <textarea
          v-model="step.description"
          placeholder="Optional description..."
          class="mt-2 w-full bg-white border border-gray-200 rounded p-2 text-xs text-gray-500 focus:ring-1 focus:ring-indigo-500 min-h-[60px]"
        ></textarea>
      </div>
    </div>
  </div>
</template>
