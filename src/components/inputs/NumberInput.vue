<script setup lang="ts">
import BaseInput from './BaseInput.vue';
import { useRoute } from 'vue-router';
const route = useRoute();

defineProps<{
  id: string;
  label: string;
  placeholder?: string;
  modelValue?: number | null;
  required?: boolean;
  error?: string;
}>();

defineEmits(['update:modelValue']);
</script>

<template>
  <BaseInput :id="id" :label="label" :required="required" :error="error" type="number">
    <input
      type="number"
      :id="id"
      :value="modelValue"
      :placeholder="placeholder"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value === '' ? null : Number(($event.target as HTMLInputElement).value))"
      class="w-full px-5 py-4 border rounded-[1.25rem] shadow-sm focus:outline-none focus:ring-2 transition-all text-sm"
      :class="[
        route.path === '/'
          ? (error ? 'bg-white/5 border-red-500/30 text-white placeholder:text-gray-600 focus:ring-red-500/20 focus:border-red-500' : 'bg-white/5 border-white/10 text-white placeholder:text-gray-600 focus:ring-indigo-500/20 focus:border-indigo-500')
          : (error ? 'bg-white border-red-300 text-gray-900 placeholder:text-gray-400 focus:ring-red-500 focus:border-red-500' : 'bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:ring-indigo-500 focus:border-indigo-500')
      ]"
    />
  </BaseInput>
</template>
