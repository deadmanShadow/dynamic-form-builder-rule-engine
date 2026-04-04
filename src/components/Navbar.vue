<template>
  <nav class="bg-white border-b border-gray-200 h-16 flex items-center shadow-sm z-50 sticky top-0">
    <div class="container mx-auto px-6 flex justify-between items-center">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <router-link to="/" class="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-indigo-800">
          FormEngine
        </router-link>
      </div>
      <div class="flex items-center gap-6">
        <router-link to="/" class="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors" active-class="text-indigo-600">Home</router-link>
        <router-link to="/builder" class="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors" active-class="text-indigo-600 border-b-2 border-indigo-600 py-5">Builder</router-link>
        <router-link to="/preview" class="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors" active-class="text-indigo-600 border-b-2 border-indigo-600 py-5">Preview</router-link>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
</script>
