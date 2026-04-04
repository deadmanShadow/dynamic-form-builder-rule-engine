import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { FormField, FormRule } from '../types/form';

export const useFormStore = defineStore('form', () => {
  // State
  const fields = ref<FormField[]>([]);
  const rules = ref<FormRule[]>([]);
  const formData = ref<Record<string, any>>({});
  const selectedFieldId = ref<string | null>(null);

  // Getters
  const getFieldById = computed(() => (id: string) => fields.value.find(f => f.id === id));
  
  const selectedField = computed(() => 
    selectedFieldId.value ? fields.value.find(f => f.id === selectedFieldId.value) : null
  );

  const getFieldByName = computed(() => (name: string) => fields.value.find(f => f.name === name));

  // Actions
  function selectField(id: string | null) {
    selectedFieldId.value = id;
  }

  function addField(field: FormField) {
    fields.value.push(field);
    // Automatically select the new field
    selectedFieldId.value = field.id;
    // Initialize formData with default value or null
    if (field.name && !(field.name in formData.value)) {
      formData.value[field.name] = field.defaultValue !== undefined ? field.defaultValue : null;
    }
  }

  function removeField(fieldId: string) {
    const index = fields.value.findIndex(f => f.id === fieldId);
    if (index !== -1) {
      if (selectedFieldId.value === fieldId) {
        selectedFieldId.value = null;
      }
      const field = fields.value[index];
      delete formData.value[field.name];
      fields.value.splice(index, 1);
      
      // Also remove any rules associated with this field
      rules.value = rules.value.filter(r => r.fieldId !== fieldId && r.targetFieldId !== fieldId);
    }
  }

  function updateField(fieldId: string, updates: Partial<FormField>) {
    const field = fields.value.find(f => f.id === fieldId);
    if (field) {
      Object.assign(field, updates);
    }
  }

  function addRule(rule: FormRule) {
    rules.value.push(rule);
  }

  function removeRule(ruleId: string) {
    rules.value = rules.value.filter(r => r.id !== ruleId);
  }

  function updateFormData(name: string, value: any) {
    formData.value[name] = value;
  }

  function clearForm() {
    fields.value = [];
    rules.value = [];
    formData.value = {};
  }

  return {
    fields,
    rules,
    formData,
    getFieldById,
    getFieldByName,
    addField,
    removeField,
    updateField,
    addRule,
    removeRule,
    updateFormData,
    clearForm,
    selectedField,
    selectedFieldId,
    selectField
  };
});
