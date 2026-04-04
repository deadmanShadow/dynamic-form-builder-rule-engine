<script setup lang="ts">
import { ref, watch } from 'vue';
import { useFormStore } from '../stores/form';
import FieldRenderer from './FieldRenderer.vue';
import { generateZodSchema } from '../utils/validation';
import { ZodError } from 'zod';

const formStore = useFormStore();
const errors = ref<Record<string, string>>({});

// Clear errors when fields change
watch(() => formStore.fields, () => {
  errors.value = {};
}, { deep: true });

const validateForm = () => {
  try {
    const schema = generateZodSchema(formStore.fields);
    schema.parse(formStore.formData);
    errors.value = {};
    return true;
  } catch (err) {
    if (err instanceof ZodError) {
      const newErrors: Record<string, string> = {};
      err.errors.forEach(e => {
        const path = e.path[0] as string;
        if (!newErrors[path]) {
          newErrors[path] = e.message;
        }
      });
      errors.value = newErrors;
    }
    return false;
  }
};

const handleSubmit = () => {
  if (validateForm()) {
    console.log('Form Data:', formStore.formData);
    alert('Form submitted successfully! Check console for data.');
  } else {
    console.warn('Form validation failed', errors.value);
  }
};
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div v-if="formStore.fields.length === 0" class="text-center py-10 text-gray-500 italic">
      No fields to display.
    </div>
    
    <div v-else class="space-y-5">
      <div v-for="field in formStore.fields" :key="field.id">
        <FieldRenderer 
          :field="field" 
          :error="errors[field.name]"
        />
      </div>
    </div>

    <div v-if="formStore.fields.length > 0" class="pt-6 border-t border-gray-100 flex flex-col gap-4">
      <div v-if="Object.keys(errors).length > 0" class="p-3 bg-red-50 border border-red-100 rounded-lg flex items-center gap-3">
        <svg class="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p class="text-xs font-medium text-red-700">Please correct the errors above before submitting.</p>
      </div>
      
      <div class="flex justify-end">
        <button
          type="submit"
          class="px-6 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all active:scale-[0.98]"
        >
          Submit Form
        </button>
      </div>
    </div>
  </form>
</template>
