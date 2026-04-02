<script setup lang="ts">
import { useCounterStore } from '../stores/counter'

const counter = useCounterStore()
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-gray-100">
    <h1 class="text-4xl font-bold text-blue-600 mb-4">Vue 3 + Vite + TypeScript</h1>
    <p class="text-lg text-gray-700 mb-8">Tailwind CSS is configured and working!</p>
    
    <div class="bg-white p-6 rounded-lg shadow-md">
      <h2 class="text-xl font-semibold mb-2 text-gray-800">Pinia Counter Store</h2>
      <p class="text-2xl font-bold text-indigo-500 mb-4">{{ counter.count }}</p>
      <div class="flex gap-2">
        <button 
          @click="counter.increment" 
          class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
        >
          Increment
        </button>
        <button 
          @click="counter.decrement" 
          class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
        >
          Decrement
        </button>
      </div>
    </div>
  </div>
</template>
