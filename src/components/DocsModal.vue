<script setup lang="ts">
import { X, BookOpen, CheckCircle2, Layout, Zap, Layers, MousePointer2 } from 'lucide-vue-next';
import { watch } from 'vue';

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits(['close']);

const steps = [
  {
    title: 'Choose Your Elements',
    description: 'Use the left toolbox to add fields like text inputs, numbers, selects, or checkboxes. Simply click to add them to your canvas.',
    icon: Layout
  },
  {
    title: 'Configure Properties',
    description: 'Select any field on the canvas to open its property panel on the right. You can change labels, IDs, placeholders, and validation rules.',
    icon: MousePointer2
  },
  {
    title: 'Add Conditional Logic',
    description: 'Head to the "Logic" tab in the right sidebar to create rules. For example, show an "Extra Info" field only if a checkbox is checked.',
    icon: Zap
  },
  {
    title: 'Manage Steps',
    description: 'Use the "Steps" tab to organize your Zynform into multiple pages. This keeps long forms manageable and user-friendly.',
    icon: Layers
  },
  {
    title: 'Preview & Export',
    description: 'Once satisfied, go to the Preview page to test the user experience. You can export the final JSON schema to use in your own apps.',
    icon: CheckCircle2
  }
];
</script>

<template>
  <teleport to="body">
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="isOpen" class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" @click="emit('close')"></div>
        
        <!-- Modal Content -->
        <div class="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden duration-300">
          <!-- Header -->
          <div class="p-8 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <div class="flex items-center gap-4">
              <router-link to="/" class="group flex items-baseline" @click="emit('close')">
                <span class="text-3xl font-black text-gray-900 tracking-tighter transition-all group-hover:scale-105">Zyn</span>
                <span class="text-3xl font-light italic text-indigo-600 tracking-tight transition-all group-hover:tracking-widest">form</span>
              </router-link>
              <div class="h-8 w-px bg-gray-200"></div>
              <div>
                <h2 class="text-xl font-black text-gray-900 uppercase tracking-tight">Documentation</h2>
                <p class="text-xs text-gray-500 font-bold tracking-widest uppercase">How to use Zynform</p>
              </div>
            </div>
            <button 
              @click="emit('close')"
              class="p-2 text-gray-400 hover:text-gray-900 hover:bg-white rounded-xl transition-all border border-transparent hover:border-gray-100 shadow-sm"
            >
              <X class="w-6 h-6" />
            </button>
          </div>

          <!-- Body -->
          <div class="p-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
            <div class="space-y-10">
              <div v-for="(step, index) in steps" :key="index" class="relative flex gap-6 group">
                <!-- Timeline line -->
                <div v-if="index < steps.length - 1" class="absolute left-6 top-14 bottom-[-40px] w-px bg-gray-100"></div>
                
                <div class="flex-shrink-0 w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 relative z-10">
                  <component :is="step.icon" class="w-5 h-5" />
                </div>
                
                <div class="space-y-2">
                  <h3 class="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-3">
                    <span class="text-indigo-600">Step {{ index + 1 }}:</span>
                    {{ step.title }}
                  </h3>
                  <p class="text-sm text-gray-500 leading-relaxed font-medium">
                    {{ step.description }}
                  </p>
                </div>
              </div>
            </div>

            <div class="mt-12 p-6 bg-indigo-50/50 rounded-3xl border border-indigo-100">
              <div class="flex items-start gap-4">
                <div class="w-10 h-10 rounded-xl bg-white border border-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                  <Zap class="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h4 class="text-sm font-black text-gray-900 uppercase tracking-tight mb-1">Pro Tip</h4>
                  <p class="text-xs text-indigo-600/70 leading-relaxed font-bold">
                    You can use the rule engine to create complex dependencies. For multi-step forms, make sure each step has a clear title and description to guide your users.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div class="p-8 border-t border-gray-100 bg-gray-50/50 flex justify-end">
            <button 
              @click="emit('close')"
              class="px-8 py-3 bg-gray-900 text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-black transition-all shadow-lg shadow-gray-100 active:scale-95"
            >
              Got it, thanks!
            </button>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #e2e8f0;
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #cbd5e1;
}
</style>
