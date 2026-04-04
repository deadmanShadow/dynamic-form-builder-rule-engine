<script setup lang="ts">
import { useFormStore } from '../stores/form';
import type { FormField } from '../types/form';
import TextInput from './inputs/TextInput.vue';
import NumberInput from './inputs/NumberInput.vue';
import SelectInput from './inputs/SelectInput.vue';
import CheckboxInput from './inputs/CheckboxInput.vue';

defineProps<{
  field: FormField;
  error?: string;
}>();

const formStore = useFormStore();
</script>

<template>
  <div class="w-full">
    <!-- Text Input -->
    <TextInput
      v-if="field.type === 'text'"
      :id="field.id"
      :label="field.label"
      :placeholder="field.placeholder"
      :required="field.required"
      :error="error"
      :model-value="formStore.formData[field.name]"
      @update:model-value="val => formStore.updateFormData(field.name, val)"
    />

    <!-- Number Input -->
    <NumberInput
      v-else-if="field.type === 'number'"
      :id="field.id"
      :label="field.label"
      :placeholder="field.placeholder"
      :required="field.required"
      :error="error"
      :model-value="formStore.formData[field.name]"
      @update:model-value="val => formStore.updateFormData(field.name, val)"
    />

    <!-- Select Dropdown -->
    <SelectInput
      v-else-if="field.type === 'select'"
      :id="field.id"
      :label="field.label"
      :options="field.options"
      :required="field.required"
      :error="error"
      :model-value="formStore.formData[field.name]"
      @update:model-value="val => formStore.updateFormData(field.name, val)"
    />

    <!-- Checkbox -->
    <CheckboxInput
      v-else-if="field.type === 'checkbox'"
      :id="field.id"
      :label="field.label"
      :placeholder="field.placeholder"
      :required="field.required"
      :error="error"
      :model-value="formStore.formData[field.name]"
      @update:model-value="val => formStore.updateFormData(field.name, val)"
    />
  </div>
</template>
