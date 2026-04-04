<script setup lang="ts">
import type { LucideIcon } from 'lucide-vue-next';

defineProps<{
  title: string;
  description: string;
  icon?: LucideIcon;
  useLogo?: boolean;
}>();
</script>

<template>
  <div class="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-gray-100 rounded-[2.5rem] bg-gray-50/30 group hover:border-indigo-200 hover:bg-indigo-50/20 transition-all duration-500">
    <div v-if="icon || useLogo" class="w-20 h-20 bg-white shadow-sm border border-gray-100 flex items-center justify-center mb-6 rounded-3xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 overflow-hidden">
      <div v-if="useLogo" class="flex items-baseline scale-75">
        <span class="text-2xl font-black text-gray-900 tracking-tighter">Zyn</span>
        <span class="text-2xl font-light italic text-indigo-600 tracking-tight">form</span>
      </div>
      <component v-else :is="icon" class="w-8 h-8 text-indigo-500" />
    </div>
    <h3 class="text-lg font-black text-gray-900 mb-2 uppercase tracking-tight">{{ title }}</h3>
    <p class="text-sm text-gray-400 max-w-xs leading-relaxed font-medium">{{ description }}</p>
    <div class="mt-8">
      <slot name="action"></slot>
    </div>
  </div>
</template>
