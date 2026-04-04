<template>
  <div class="h-full flex flex-col bg-white">
    <!-- Tab Navigation -->
    <div class="flex border-b border-gray-100 bg-gray-50/30 p-2 gap-1">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        @click="activeTab = tab.id"
        class="flex-1 py-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all rounded-xl border"
        :class="activeTab === tab.id 
          ? 'bg-white text-indigo-600 border-gray-100 shadow-sm' 
          : 'text-gray-400 border-transparent hover:text-gray-600'"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Tab Content -->
    <div class="flex-grow overflow-y-auto custom-scrollbar">
      <Transition
        mode="out-in"
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-1"
      >
        <div :key="activeTab">
          <div v-if="activeTab === 'properties'">
            <FieldProperties />
          </div>
          <div v-else-if="activeTab === 'rules'">
            <RuleBuilder />
          </div>
          <div v-else>
            <StepManager />
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import FieldProperties from './FieldProperties.vue';
import RuleBuilder from './RuleBuilder.vue';
import StepManager from './StepManager.vue';

const activeTab = ref<'properties' | 'rules' | 'steps'>('properties');

const tabs = [
  { id: 'properties', label: 'Props' },
  { id: 'rules', label: 'Logic' },
  { id: 'steps', label: 'Steps' }
] as const;
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #e5e7eb;
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #d1d5db;
}
</style>
