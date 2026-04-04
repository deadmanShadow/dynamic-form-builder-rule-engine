<script setup lang="ts">
import BaseInput from './BaseInput.vue';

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
      class="w-full px-3 py-2 bg-white border rounded-md shadow-sm focus:outline-none focus:ring-2 transition-all text-gray-700 text-sm"
      :class="error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500'"
    />
  </BaseInput>
</template>
