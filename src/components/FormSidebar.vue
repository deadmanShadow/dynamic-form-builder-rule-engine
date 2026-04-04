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
    <div class="flex items-center gap-3 mb-8">
      <router-link to="/" class="group flex items-baseline">
        <span class="text-2xl font-black text-gray-900 tracking-tighter">Zyn</span>
        <span class="text-2xl font-light italic text-indigo-600 tracking-tight">form</span>
      </router-link>
      <div class="h-4 w-px bg-gray-200 mx-1"></div>
      <div>
        <h2 class="text-xs font-black text-gray-400 uppercase tracking-widest leading-none">Toolbox</h2>
        <p class="text-[8px] text-indigo-400 font-bold uppercase mt-1">Add Elements</p>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4">
      <button
        v-for="element in formElements"
        :key="element.type"
        @click="addNewField(element)"
        class="flex items-center gap-4 p-4 text-sm font-bold text-gray-700 bg-white border border-gray-200 rounded-2xl shadow-sm hover:border-indigo-500 hover:text-indigo-600 hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300 group relative overflow-hidden active:scale-95"
      >
        <div class="absolute inset-0 bg-gradient-to-br from-indigo-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div :class="['flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 text-gray-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 relative z-10']">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" :d="element.icon" />
          </svg>
        </div>
        <span class="relative z-10">{{ element.label }}</span>
        <div class="ml-auto relative z-10">
          <svg class="w-4 h-4 text-indigo-400 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4" />
          </svg>
        </div>
      </button>
    </div>
  </div>
</template>
