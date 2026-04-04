import { defineStore } from 'pinia';
import { ref, computed, watch } from 'vue';
import type { FormField, FormRule, FormStep, FormSchema } from '../types/form';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'vue-sonner';

const STORAGE_KEY = 'form_builder_schema';
const DATA_KEY = 'form_builder_data';

export const useFormStore = defineStore('form', () => {
  // State
  const fields = ref<FormField[]>([]);
  const rules = ref<FormRule[]>([]);
  const steps = ref<FormStep[]>([{ id: 'default', title: 'Step 1', order: 0 }]);
  const formData = ref<Record<string, any>>({});
  const selectedFieldId = ref<string | null>(null);
  const isDocsOpen = ref(false);

  // Load from localStorage
  const loadFromStorage = () => {
    const savedSchema = localStorage.getItem(STORAGE_KEY);
    if (savedSchema) {
      const parsed: FormSchema = JSON.parse(savedSchema);
      fields.value = parsed.fields || [];
      rules.value = parsed.rules || [];
      steps.value = parsed.steps || [{ id: 'default', title: 'Step 1', order: 0 }];
    }
    const savedData = localStorage.getItem(DATA_KEY);
    if (savedData) {
      formData.value = JSON.parse(savedData);
    }
  };

  loadFromStorage();

  // Watch and persist
  watch([fields, rules, steps], () => {
    const schema: FormSchema = {
      fields: fields.value,
      rules: rules.value,
      steps: steps.value
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(schema));
  }, { deep: true });

  watch(formData, () => {
    localStorage.setItem(DATA_KEY, JSON.stringify(formData.value));
  }, { deep: true });

  // Getters
  const selectedField = computed(() => 
    selectedFieldId.value ? fields.value.find(f => f.id === selectedFieldId.value) : null
  );

  const sortedSteps = computed(() => [...steps.value].sort((a, b) => a.order - b.order));

  // Actions
  function selectField(id: string | null) {
    selectedFieldId.value = id;
  }

  function addField(field: FormField) {
    // Assign to current first step if not specified
    if (!field.stepId && steps.value.length > 0) {
      field.stepId = steps.value[0].id;
    }
    fields.value.push(field);
    selectedFieldId.value = field.id;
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
      rules.value = rules.value.filter(r => r.targetFieldId !== fieldId);
    }
  }

  function updateField(fieldId: string, updates: Partial<FormField>) {
    const field = fields.value.find(f => f.id === fieldId);
    if (field) {
      Object.assign(field, updates);
    }
  }

  function toggleDocs(open?: boolean) {
    isDocsOpen.value = open !== undefined ? open : !isDocsOpen.value;
  }

  function addStep() {
    const newStep: FormStep = {
      id: uuidv4(),
      title: `Step ${steps.value.length + 1}`,
      order: steps.value.length
    };
    steps.value.push(newStep);
    return newStep;
  }

  function removeStep(stepId: string) {
    if (steps.value.length <= 1) return; // Must have at least one step
    steps.value = steps.value.filter(s => s.id !== stepId);
    // Remove fields in this step or move them? Let's move them to the first step
    const firstStepId = steps.value[0].id;
    fields.value.forEach(f => {
      if (f.stepId === stepId) {
        f.stepId = firstStepId;
      }
    });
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
    steps.value = [{ id: 'default', title: 'Step 1', order: 0 }];
    formData.value = {};
    selectedFieldId.value = null;
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(DATA_KEY);
  }

  function exportSchema() {
    if (!fields.value || fields.value.length === 0) {
      toast.error('Only Json file cannot be downloaded without adding something.', {
        duration: 4000,
      });
      return;
    }
    const schema: FormSchema = {
      fields: fields.value,
      rules: rules.value,
      steps: steps.value
    };
    const blob = new Blob([JSON.stringify(schema, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'form-schema.json';
    a.click();
    URL.revokeObjectURL(url);
    
    toast.success('Schema exported successfully!', {
      description: 'The JSON file has been downloaded to your machine.',
    });
  }

  function importSchema(jsonStr: string) {
    try {
      const parsed: FormSchema = JSON.parse(jsonStr);
      fields.value = parsed.fields || [];
      rules.value = parsed.rules || [];
      steps.value = parsed.steps || [{ id: 'default', title: 'Step 1', order: 0 }];
      formData.value = {}; // Reset data on new schema
      selectedFieldId.value = null;
      toast.success('Schema imported successfully!');
    } catch (e) {
      console.error('Invalid schema JSON', e);
      toast.error('Import failed', {
        description: 'The provided JSON file is invalid.',
      });
    }
  }

  return {
    fields,
    rules,
    steps,
    formData,
    selectedField,
    selectedFieldId,
    sortedSteps,
    selectField,
    addField,
    removeField,
    updateField,
    addStep,
    removeStep,
    addRule,
    removeRule,
    updateFormData,
    clearForm,
    exportSchema,
    importSchema,
    isDocsOpen,
    toggleDocs
  };
});
