<script setup lang="ts">
import { Loader2 } from 'lucide-vue-next';
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
    <div class="flex flex-col items-center gap-8">
      <div class="relative flex items-baseline gap-1">
        <span class="text-7xl font-black text-gray-900 tracking-tighter animate-pulse">Zyn</span>
        <span class="text-7xl font-thin italic text-indigo-600 tracking-tight">form</span>
        <div class="absolute -right-4 bottom-4 w-3 h-3 rounded-full bg-indigo-500 animate-bounce"></div>
      </div>
      <div class="flex flex-col items-center">
        <div class="w-12 h-1 bg-gray-100 rounded-full overflow-hidden relative mb-4">
          <div class="absolute inset-0 bg-indigo-600 animate-loading-bar"></div>
        </div>
        <span class="text-[10px] text-gray-400 font-black uppercase tracking-[0.3em]">Initialising Engine</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes loading-bar {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
.animate-loading-bar {
  animation: loading-bar 1.5s infinite ease-in-out;
}
</style>
