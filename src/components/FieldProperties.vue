<script setup lang="ts">
import { computed } from 'vue';
import { useFormStore } from '../stores/form';
import type { Option } from '../types/form';
import EmptyState from './EmptyState.vue';

const formStore = useFormStore();
const field = computed(() => formStore.selectedField);

function updateField(updates: any) {
  if (field.value) {
    formStore.updateField(field.value.id, updates);
  }
}

function addOption() {
  if (field.value && field.value.options) {
    const newOptions = [...field.value.options, { label: 'New Option', value: `option_${field.value.options.length + 1}` }];
    updateField({ options: newOptions });
  }
}

function removeOption(index: number) {
  if (field.value && field.value.options) {
    const newOptions = field.value.options.filter((_, i) => i !== index);
    updateField({ options: newOptions });
  }
}

function updateOption(index: number, updates: Partial<Option>) {
  if (field.value && field.value.options) {
    const newOptions = field.value.options.map((opt, i) => 
      i === index ? { ...opt, ...updates } : opt
    );
    updateField({ options: newOptions });
  }
}
</script>

<template>
  <div class="p-6">
    <EmptyState 
      v-if="!field"
      title="No field selected"
      description="Click on any field in the canvas to customize its behavior and appearance."
    />

    <div v-else class="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <header class="flex justify-between items-center border-b border-gray-100 pb-4">
        <h2 class="text-lg font-bold text-gray-900">Field Properties</h2>
        <span class="px-2 py-1 text-xs font-bold bg-indigo-50 text-indigo-600 rounded uppercase tracking-wider">
          {{ field.type }}
        </span>
      </header>

      <!-- Basic Properties -->
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Field Label</label>
          <input
            type="text"
            :value="field.label"
            @input="e => updateField({ label: (e.target as HTMLInputElement).value })"
            class="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Field Name (ID)</label>
          <input
            type="text"
            :value="field.name"
            @input="e => updateField({ name: (e.target as HTMLInputElement).value })"
            class="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm font-mono"
          />
        </div>

        <div v-if="field.type === 'text' || field.type === 'number'">
          <label class="block text-sm font-medium text-gray-700 mb-1">Placeholder</label>
          <input
            type="text"
            :value="field.placeholder"
            @input="e => updateField({ placeholder: (e.target as HTMLInputElement).value })"
            class="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          />
        </div>

        <div class="flex items-center gap-2 pt-2">
          <input
            type="checkbox"
            :id="'req-' + field.id"
            :checked="field.required"
            @change="e => updateField({ required: (e.target as HTMLInputElement).checked })"
            class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          />
          <label :for="'req-' + field.id" class="text-sm font-medium text-gray-700">Required Field</label>
        </div>

        <div class="pt-2">
          <label class="block text-sm font-medium text-gray-700 mb-1">Assign to Step</label>
          <select
            :value="field.stepId"
            @change="e => updateField({ stepId: (e.target as HTMLSelectElement).value })"
            class="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          >
            <option v-for="step in formStore.sortedSteps" :key="step.id" :value="step.id">
              {{ step.title }}
            </option>
          </select>
        </div>
      </div>

      <!-- Default Value -->
      <div class="pt-4 border-t border-gray-100">
        <label class="block text-sm font-medium text-gray-700 mb-1">Default Value</label>
        
        <input
          v-if="field.type === 'text'"
          type="text"
          :value="field.defaultValue"
          @input="e => updateField({ defaultValue: (e.target as HTMLInputElement).value })"
          class="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
        />

        <input
          v-else-if="field.type === 'number'"
          type="number"
          :value="field.defaultValue"
          @input="e => updateField({ defaultValue: Number((e.target as HTMLInputElement).value) })"
          class="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
        />

        <div v-else-if="field.type === 'checkbox'" class="flex items-center gap-2">
          <input
            type="checkbox"
            :checked="field.defaultValue"
            @change="e => updateField({ defaultValue: (e.target as HTMLInputElement).checked })"
            class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          />
          <span class="text-sm text-gray-500">Checked by default</span>
        </div>

        <select
          v-else-if="field.type === 'select'"
          :value="field.defaultValue"
          @change="e => updateField({ defaultValue: (e.target as HTMLSelectElement).value })"
          class="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
        >
          <option :value="undefined">No default</option>
          <option v-for="opt in field.options" :key="opt.value" :value="opt.value">
            {{ opt.label }}
          </option>
        </select>
      </div>

      <!-- Options (for Select) -->
      <div v-if="field.type === 'select'" class="pt-4 border-t border-gray-100">
        <div class="flex justify-between items-center mb-3">
          <label class="block text-sm font-medium text-gray-700">Options</label>
          <button
            @click="addOption"
            class="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
          >
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4" />
            </svg>
            Add Option
          </button>
        </div>
        
        <div class="space-y-2">
          <div v-for="(opt, idx) in field.options" :key="idx" class="flex gap-2 items-center">
            <input
              type="text"
              :value="opt.label"
              @input="e => updateOption(idx, { label: (e.target as HTMLInputElement).value })"
              placeholder="Label"
              class="flex-1 px-2 py-1.5 text-xs border border-gray-300 rounded shadow-sm focus:ring-1 focus:ring-indigo-500"
            />
            <input
              type="text"
              :value="opt.value"
              @input="e => updateOption(idx, { value: (e.target as HTMLInputElement).value })"
              placeholder="Value"
              class="flex-1 px-2 py-1.5 text-xs border border-gray-300 rounded shadow-sm focus:ring-1 focus:ring-indigo-500 font-mono"
            />
            <button
              @click="removeOption(idx)"
              class="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
