<script setup lang="ts">
import { useRoute } from 'vue-router';
const route = useRoute();

defineProps<{
  label: string;
  id: string;
  required?: boolean;
  error?: string;
  type?: string;
}>();
</script>

<template>
  <div class="space-y-2.5 w-full group/field">
    <div class="flex items-center justify-between">
      <label 
        :for="id" 
        class="block text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-300"
        :class="[
          route.path === '/' 
            ? 'text-gray-500 group-hover/field:text-indigo-400' 
            : 'text-gray-400 group-hover/field:text-indigo-600'
        ]"
      >
        {{ label }}
        <span v-if="required" class="text-red-500 ml-1" title="Required">*</span>
      </label>
      <div class="flex items-center gap-2">
        <Transition
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="opacity-0 scale-95"
          enter-to-class="opacity-100 scale-100"
        >
          <span 
            v-if="error" 
            class="px-2.5 py-1 text-[9px] font-black rounded-lg border uppercase tracking-widest animate-pulse"
            :class="[
              route.path === '/' 
                ? 'bg-red-500/10 text-red-400 border-red-500/20' 
                : 'bg-red-50 text-red-500 border-red-100'
            ]"
          >
            Invalid
          </span>
        </Transition>
        <span 
          v-if="type" 
          class="px-2.5 py-1 text-[9px] font-black rounded-lg border uppercase tracking-widest"
          :class="[
            route.path === '/' 
              ? 'bg-white/5 text-gray-500 border-white/10' 
              : 'bg-gray-50 text-gray-400 border-gray-100'
          ]"
        >
          {{ type }}
        </span>
      </div>
    </div>
    
    <div class="relative group/input">
      <slot />
    </div>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
    >
      <p 
        v-if="error" 
        class="text-[10px] font-bold flex items-center gap-1.5 px-2 py-1 rounded-lg border mt-2"
        :class="[
          route.path === '/' 
            ? 'text-red-500 bg-red-500/5 border-red-500/10' 
            : 'text-red-500 bg-red-50 border-red-100'
        ]"
      >
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        {{ error }}
      </p>
    </Transition>
  </div>
</template>
