<template>
  <nav class="bg-gray-800 p-4">
    <div class="container mx-auto flex justify-between items-center">
      <router-link to="/" class="text-white text-lg font-bold">Dynamic Form Builder</router-link>
      <div class="space-x-4">
        <router-link to="/" class="text-gray-300 hover:text-white">Home</router-link>
        <router-link to="/builder" class="text-gray-300 hover:text-white">Builder</router-link>
        <router-link to="/preview" class="text-gray-300 hover:text-white">Preview</router-link>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
</script>
