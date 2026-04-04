<script setup lang="ts">
import { useFormStore } from '../stores/form';
import FieldRenderer from './FieldRenderer.vue';
import draggable from 'vuedraggable';
import { getFieldVisibility } from '../utils/ruleEngine';

const formStore = useFormStore();
</script>

<template>
  <div class="space-y-10 pb-20">
    <!-- Empty State -->
    <div v-if="formStore.fields.length === 0" class="flex flex-col items-center justify-center py-32 text-center border-2 border-dashed border-gray-200 rounded-[2rem] bg-gray-50/50 group hover:border-indigo-300 hover:bg-indigo-50/30 transition-all duration-500">
      
      <h3 class="text-xl font-bold text-gray-900 mb-2">Start your masterpiece</h3>
      <p class="text-gray-500 max-w-xs mx-auto leading-relaxed">
        Click on an element in the left sidebar to add your first field and begin building your form.
      </p>
    </div>

    <div v-else v-for="(step, sIdx) in formStore.sortedSteps" :key="step.id" class="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div class="flex items-center justify-between group/step">
        <div class="flex items-center gap-4">
          <div class="w-8 h-8 rounded-2xl bg-indigo-600 text-white text-xs font-black flex items-center justify-center shadow-lg shadow-indigo-100 group-hover/step:rotate-12 transition-transform">
            {{ sIdx + 1 }}
          </div>
          <div>
            <h3 class="text-sm font-black text-gray-900 uppercase tracking-[0.2em]">{{ step.title }}</h3>
            <p v-if="step.description" class="text-[10px] text-gray-400 font-medium">{{ step.description }}</p>
          </div>
        </div>
        <div class="h-px flex-grow bg-gradient-to-r from-gray-100 to-transparent ml-6"></div>
      </div>

      <draggable
        :model-value="formStore.fields.filter(f => f.stepId === step.id)"
        @update:model-value="(newFields: any[]) => {
          // Find all fields NOT in this step
          const otherFields = formStore.fields.filter(f => f.stepId !== step.id);
          // Combine (note: this simple logic might need refinement for global ordering)
          formStore.fields = [...otherFields, ...newFields];
        }"
        item-key="id"
        class="space-y-4 min-h-[50px]"
        handle=".drag-handle"
        ghost-class="opacity-50"
        :group="'fields'"
      >
        <template #item="{ element: field }">
          <div
            @click="formStore.selectField(field.id)"
            class="relative group p-4 bg-white border rounded-lg transition-all cursor-pointer"
            :class="[
              formStore.selectedFieldId === field.id 
                ? 'border-indigo-500 ring-2 ring-indigo-50 shadow-md' 
                : 'border-gray-100 hover:border-indigo-200 hover:shadow-sm',
              !getFieldVisibility(field.id, formStore.rules, formStore.formData, formStore.fields) ? 'opacity-40 grayscale-[0.5]' : ''
            ]"
          >
            <!-- Hidden Badge -->
            <div v-if="!getFieldVisibility(field.id, formStore.rules, formStore.formData, formStore.fields)" class="absolute -top-2 -left-2 z-30">
              <span class="px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-bold rounded shadow-sm border border-amber-200">
                HIDDEN BY RULE
              </span>
            </div>
            <!-- Drag Handle -->
            <div class="absolute left-0 top-0 bottom-0 w-6 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-grab active:cursor-grabbing drag-handle">
              <svg class="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M7 7a1 1 0 100-2 1 1 0 000 2zm3 0a1 1 0 100-2 1 1 0 000 2zm3 0a1 1 0 100-2 1 1 0 000 2zm-6 3a1 1 0 100-2 1 1 0 000 2zm3 0a1 1 0 100-2 1 1 0 000 2zm3 0a1 1 0 100-2 1 1 0 000 2zm-6 3a1 1 0 100-2 1 1 0 000 2zm3 0a1 1 0 100-2 1 1 0 000 2zm3 0a1 1 0 100-2 1 1 0 000 2z" />
              </svg>
            </div>

            <!-- Field Actions -->
            <div 
              class="absolute right-4 top-4 flex gap-2 transition-opacity z-20"
              :class="formStore.selectedFieldId === field.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'"
            >
              <button
                @click.stop="formStore.removeField(field.id)"
                class="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                title="Remove field"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>

            <!-- Field Component -->
            <div class="ml-4">
              <FieldRenderer :field="field" />
            </div>
          </div>
        </template>
      </draggable>
    </div>
  </div>
</template>
