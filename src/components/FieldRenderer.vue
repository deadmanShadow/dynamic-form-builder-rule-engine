<script setup lang="ts">
import { useFormStore } from '../stores/form';
import type { FormField } from '../types/form';

const props = defineProps<{
  field: FormField;
}>();

const formStore = useFormStore();
</script>

<template>
  <div class="space-y-2 max-w-lg">
    <div class="flex items-center gap-2">
      <label :for="field.id" class="block text-sm font-semibold text-gray-800">
        {{ field.label }}
        <span v-if="field.required" class="text-red-500 ml-0.5">*</span>
      </label>
      <span class="px-1.5 py-0.5 text-[10px] font-medium bg-gray-100 text-gray-500 rounded uppercase tracking-wider">
        {{ field.type }}
      </span>
    </div>

    <!-- Text Input -->
    <template v-if="field.type === 'text'">
      <input
        type="text"
        :id="field.id"
        :placeholder="field.placeholder"
        :value="formStore.formData[field.name]"
        @input="e => formStore.updateFormData(field.name, (e.target as HTMLInputElement).value)"
        class="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-gray-700"
      />
    </template>

    <!-- Number Input -->
    <template v-else-if="field.type === 'number'">
      <input
        type="number"
        :id="field.id"
        :placeholder="field.placeholder"
        :value="formStore.formData[field.name]"
        @input="e => formStore.updateFormData(field.name, Number((e.target as HTMLInputElement).value))"
        class="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-gray-700"
      />
    </template>

    <!-- Select Dropdown -->
    <template v-else-if="field.type === 'select'">
      <select
        :id="field.id"
        :value="formStore.formData[field.name]"
        @change="e => formStore.updateFormData(field.name, (e.target as HTMLSelectElement).value)"
        class="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-gray-700 appearance-none"
      >
        <option v-for="option in field.options" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
    </template>

    <!-- Checkbox -->
    <template v-else-if="field.type === 'checkbox'">
      <div class="flex items-center gap-2 py-1">
        <input
          type="checkbox"
          :id="field.id"
          :checked="formStore.formData[field.name]"
          @change="e => formStore.updateFormData(field.name, (e.target as HTMLInputElement).checked)"
          class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
        />
        <label :for="field.id" class="text-sm text-gray-600">
          {{ field.placeholder || 'Check this box' }}
        </label>
      </div>
    </template>
  </div>
</template>
