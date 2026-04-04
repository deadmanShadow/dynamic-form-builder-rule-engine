<script setup lang="ts">
import BaseInput from './BaseInput.vue';

defineProps<{
  id: string;
  label: string;
  placeholder?: string;
  modelValue?: boolean;
  required?: boolean;
  error?: string;
}>();

defineEmits(['update:modelValue']);
</script>

<template>
  <BaseInput :id="id" :label="label" :required="required" :error="error" type="checkbox">
    <div class="flex items-center gap-2.5 py-1.5 px-0.5">
      <input
        type="checkbox"
        :id="id"
        :checked="modelValue"
        @change="$emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
        class="w-4.5 h-4.5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 transition-all cursor-pointer"
        :class="error ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-indigo-500'"
      />
      <label :for="id" class="text-sm text-gray-600 cursor-pointer select-none">
        {{ placeholder || 'Check this box' }}
      </label>
    </div>
  </BaseInput>
</template>
