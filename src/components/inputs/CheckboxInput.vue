<script setup lang="ts">
import BaseInput from './BaseInput.vue';
import { useRoute } from 'vue-router';
const route = useRoute();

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
    <div 
      class="flex items-center gap-4 py-4 px-5 border rounded-[1.25rem] transition-all"
      :class="[
        route.path === '/'
          ? 'bg-white/5 border-white/10 group-hover:bg-white/[0.08]'
          : 'bg-gray-50 border-gray-100 group-hover:bg-gray-100/50'
      ]"
    >
      <input
        type="checkbox"
        :id="id"
        :checked="modelValue"
        @change="$emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
        class="w-5 h-5 text-indigo-600 rounded-lg focus:ring-indigo-500/40 transition-all cursor-pointer"
        :class="[
          route.path === '/'
            ? (error ? 'bg-gray-950 border-red-500/40' : 'bg-gray-950 border-white/10')
            : (error ? 'bg-white border-red-300' : 'bg-white border-gray-300')
        ]"
      />
      <label 
        :for="id" 
        class="text-sm cursor-pointer select-none font-medium transition-colors"
        :class="route.path === '/' ? 'text-gray-400' : 'text-gray-600'"
      >
        {{ placeholder || 'Check this box' }}
      </label>
    </div>
  </BaseInput>
</template>
