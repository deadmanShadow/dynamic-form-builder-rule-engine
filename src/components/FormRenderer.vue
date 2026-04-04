<script setup lang="ts">
import { useFormStore } from '../stores/form';
import FieldRenderer from './FieldRenderer.vue';

const formStore = useFormStore();

const handleSubmit = () => {
  console.log('Form Data:', formStore.formData);
  alert('Form submitted! Check console for data.');
};
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div v-if="formStore.fields.length === 0" class="text-center py-10 text-gray-500 italic">
      No fields to display.
    </div>
    
    <div v-else class="space-y-4">
      <div v-for="field in formStore.fields" :key="field.id">
        <FieldRenderer :field="field" />
      </div>
    </div>

    <div v-if="formStore.fields.length > 0" class="pt-6 border-t border-gray-100 flex justify-end">
      <button
        type="submit"
        class="px-6 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all"
      >
        Submit Form
      </button>
    </div>
  </form>
</template>
