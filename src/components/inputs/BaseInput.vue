<script setup lang="ts">
defineProps<{
  label: string;
  id: string;
  required?: boolean;
  error?: string;
  type?: string;
}>();
</script>

<template>
  <div class="space-y-1.5 w-full">
    <div class="flex items-center justify-between">
      <label :for="id" class="block text-sm font-semibold text-gray-700">
        {{ label }}
        <span v-if="required" class="text-red-500 ml-0.5" title="Required">*</span>
      </label>
      <span v-if="type" class="px-1.5 py-0.5 text-[10px] font-bold bg-gray-100 text-gray-400 rounded uppercase tracking-wider">
        {{ type }}
      </span>
    </div>
    
    <slot />

    <p v-if="error" class="text-xs font-medium text-red-500 animate-in fade-in slide-in-from-top-1">
      {{ error }}
    </p>
  </div>
</template>
