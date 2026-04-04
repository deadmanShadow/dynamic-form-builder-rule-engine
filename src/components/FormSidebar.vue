<script setup lang="ts">
import { useFormStore } from '../stores/form';
import type { FieldType, FormField } from '../types/form';
import { v4 as uuidv4 } from 'uuid';

const formStore = useFormStore();

interface FormElement {
  type: FieldType;
  label: string;
  icon: string;
}

const formElements: FormElement[] = [
  { type: 'text', label: 'Short Text', icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' },
  { type: 'number', label: 'Number Input', icon: 'M7 20l4-16m2 16l4-16M6 9h14M4 15h14' },
  { type: 'select', label: 'Dropdown', icon: 'M19 9l-7 7-7-7' },
  { type: 'checkbox', label: 'Checkbox', icon: 'M5 13l4 4L19 7' },
];

function addNewField(element: FormElement) {
  const newField: FormField = {
    id: uuidv4(),
    type: element.type,
    label: `New ${element.label}`,
    name: `${element.type}_${Date.now()}`,
    placeholder: element.type === 'text' || element.type === 'number' ? 'Enter value...' : undefined,
    required: false,
    options: element.type === 'select' ? [
      { label: 'Option 1', value: 'option1' },
      { label: 'Option 2', value: 'option2' }
    ] : undefined,
    defaultValue: element.type === 'checkbox' ? false : undefined
  };
  formStore.addField(newField);
}
</script>

<template>
  <div class="p-6">
    <h2 class="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
      Add Form Elements
    </h2>
    <div class="grid grid-cols-1 gap-3">
      <button
        v-for="element in formElements"
        :key="element.type"
        @click="addNewField(element)"
        class="flex items-center gap-3 p-3 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg shadow-sm hover:border-indigo-500 hover:text-indigo-600 transition-all group"
      >
        <div class="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-md bg-indigo-50 text-indigo-500 group-hover:bg-indigo-100 group-hover:text-indigo-600">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="element.icon" />
          </svg>
        </div>
        <span>{{ element.label }}</span>
        <svg class="ml-auto w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>
  </div>
</template>
