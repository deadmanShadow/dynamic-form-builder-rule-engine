<script setup lang="ts">
import BaseInput from './BaseInput.vue';
import type { Option } from '../../types/form';

defineProps<{
  id: string;
  label: string;
  options?: Option[];
  modelValue?: any;
  required?: boolean;
  error?: string;
}>();

defineEmits(['update:modelValue']);
</script>

<template>
  <BaseInput :id="id" :label="label" :required="required" :error="error" type="select">
    <div class="relative">
      <select
        :id="id"
        :value="modelValue"
        @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
        class="w-full px-3 py-2 bg-white border rounded-md shadow-sm focus:outline-none focus:ring-2 transition-all text-gray-700 text-sm appearance-none"
        :class="error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500'"
      >
        <option :value="undefined" disabled hidden>Select an option...</option>
        <option v-for="option in options" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
      <div class="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
        <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  </BaseInput>
</template>
