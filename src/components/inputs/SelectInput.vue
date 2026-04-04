<script setup lang="ts">
import BaseInput from './BaseInput.vue';
import type { Option } from '../../types/form';
import { useRoute } from 'vue-router';
const route = useRoute();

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
        class="w-full px-5 py-4 border rounded-[1.25rem] shadow-sm focus:outline-none focus:ring-2 transition-all text-sm appearance-none"
        :class="[
          route.path === '/'
            ? (error ? 'bg-gray-900 border-red-500/30 text-white focus:ring-red-500/20 focus:border-red-500' : 'bg-gray-900 border-white/10 text-white focus:ring-indigo-500/20 focus:border-indigo-500')
            : (error ? 'bg-white border-red-300 text-gray-900 focus:ring-red-500 focus:border-red-500' : 'bg-white border-gray-300 text-gray-900 focus:ring-indigo-500 focus:border-indigo-500')
        ]"
      >
        <option :value="undefined" disabled hidden :class="route.path === '/' ? 'bg-gray-900' : 'bg-white'">Select an option...</option>
        <option v-for="option in options" :key="option.value" :value="option.value" :class="route.path === '/' ? 'bg-gray-900' : 'bg-white'">
          {{ option.label }}
        </option>
      </select>
      <div class="absolute inset-y-0 right-0 flex items-center pr-5 pointer-events-none">
        <svg 
          class="w-4 h-4 transition-colors" 
          :class="route.path === '/' ? 'text-gray-500' : 'text-gray-400'"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  </BaseInput>
</template>
