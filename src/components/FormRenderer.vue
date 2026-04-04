<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useFormStore } from '../stores/form';
import FieldRenderer from './FieldRenderer.vue';
import { generateZodSchema } from '../utils/validation';
import { ZodError } from 'zod';
import { getFieldVisibility } from '../utils/ruleEngine';
import { toast } from 'vue-sonner';

const formStore = useFormStore();
const errors = ref<Record<string, string>>({});
const currentStepIndex = ref(0);

const visibleFields = ref<string[]>([]);

const updateVisibility = () => {
  visibleFields.value = formStore.fields
    .filter(f => getFieldVisibility(f.id, formStore.rules, formStore.formData, formStore.fields))
    .map(f => f.id);
};

// Initial visibility
updateVisibility();

// Watch for data changes to re-evaluate rules
watch(() => formStore.formData, () => {
  updateVisibility();
}, { deep: true });

// Watch for schema changes
watch(() => formStore.fields, () => {
  errors.value = {};
  updateVisibility();
}, { deep: true });

const currentStep = computed(() => formStore.sortedSteps[currentStepIndex.value]);
const isFirstStep = computed(() => currentStepIndex.value === 0);
const isLastStep = computed(() => currentStepIndex.value === formStore.sortedSteps.length - 1);

const fieldsInCurrentStep = computed(() => {
  if (!currentStep.value) return [];
  return formStore.fields.filter(f => f.stepId === currentStep.value.id);
});

const validateStep = () => {
  try {
    // Only validate fields in current step that are visible
    const activeFieldsInStep = fieldsInCurrentStep.value.filter(f => visibleFields.value.includes(f.id));
    const schema = generateZodSchema(activeFieldsInStep);
    
    const activeData: Record<string, any> = {};
    activeFieldsInStep.forEach(f => {
      activeData[f.name] = formStore.formData[f.name];
    });

    schema.parse(activeData);
    errors.value = {};
    return true;
  } catch (err: any) {
    if (err instanceof ZodError) {
      const newErrors: Record<string, string> = {};
      (err as any).errors.forEach((issue: any) => {
        const path = issue.path[0] as string;
        if (!newErrors[path]) {
          newErrors[path] = issue.message;
        }
      });
      errors.value = newErrors;
    }
    return false;
  }
};

const nextStep = () => {
  if (validateStep()) {
    if (!isLastStep.value) {
      currentStepIndex.value++;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
};

const prevStep = () => {
  if (!isFirstStep.value) {
    currentStepIndex.value--;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

const handleSubmit = () => {
  if (validateStep()) {
    console.log('Final Form Data:', formStore.formData);
    toast.success('Form submitted successfully!', {
      description: 'Check console for data.',
    });
    // Optional: Reset form or navigate away
  } else {
    console.warn('Form validation failed', errors.value);
    toast.error('Form validation failed', {
      description: 'Please check the errors in the form.',
    });
  }
};
</script>

<template>
  <div class="space-y-12">
    <!-- Step Indicator -->
    <div v-if="formStore.sortedSteps.length > 1" class="flex items-center justify-between mb-12 px-2">
      <div 
        v-for="(step, index) in formStore.sortedSteps" 
        :key="step.id"
        class="flex flex-col items-center flex-1 relative"
      >
        <!-- Connector Line -->
        <div 
          v-if="index < formStore.sortedSteps.length - 1"
          class="absolute h-[2px] w-full top-6 left-1/2 -z-10 bg-gray-100"
        >
          <div 
            class="h-full bg-indigo-600 transition-all duration-500 ease-out"
            :style="{ width: index < currentStepIndex ? '100%' : '0%' }"
          ></div>
        </div>

        <div 
          class="w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-black border-2 transition-all duration-500"
          :class="[
            index === currentStepIndex ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-100 scale-110 rotate-3' : 
            index < currentStepIndex ? 'bg-white border-indigo-600 text-indigo-600' : 
            'bg-white border-gray-100 text-gray-300'
          ]"
        >
          <svg v-if="index < currentStepIndex" class="w-6 h-6 animate-in zoom-in duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
          </svg>
          <span v-else>{{ index + 1 }}</span>
        </div>
        <span 
          class="mt-3 text-[10px] font-black uppercase tracking-[0.2em] transition-colors duration-300"
          :class="index <= currentStepIndex ? 'text-indigo-600' : 'text-gray-300'"
        >
          {{ step.title }}
        </span>
      </div>
    </div>

    <form @submit.prevent="handleSubmit" class="space-y-8">
      <div v-if="formStore.fields.length === 0" class="text-center py-20 bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-100">
        <p class="text-gray-400 font-bold uppercase tracking-widest text-xs">No fields to display</p>
      </div>
      
      <Transition
        mode="out-in"
        enter-active-class="transition duration-500 ease-out"
        enter-from-class="opacity-0 translate-x-8"
        enter-to-class="opacity-100 translate-x-0"
        leave-active-class="transition duration-400 ease-in"
        leave-from-class="opacity-100 translate-x-0"
        leave-to-class="opacity-0 -translate-x-8"
      >
        <div :key="currentStepIndex" class="space-y-8">
          <header v-if="currentStep" class="mb-10">
            <h2 class="text-3xl font-black text-gray-900 tracking-tight">{{ currentStep.title }}</h2>
            <p v-if="currentStep.description" class="text-gray-500 mt-2 leading-relaxed">{{ currentStep.description }}</p>
            <div class="h-1.5 w-12 bg-indigo-600 rounded-full mt-4"></div>
          </header>

          <div class="space-y-6">
            <div 
              v-for="field in fieldsInCurrentStep" 
              :key="field.id"
              class="animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
              <FieldRenderer 
                v-show="visibleFields.includes(field.id)"
                :field="field" 
                :error="errors[field.name]"
              />
            </div>
          </div>
        </div>
      </Transition>

      <div v-if="formStore.fields.length > 0" class="pt-10 border-t border-gray-100 flex flex-col gap-6">
        <Transition
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="opacity-0 -translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-200 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-2"
        >
          <div v-if="Object.keys(errors).length > 0" class="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-4 shadow-sm shadow-red-50">
            <div class="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
              <svg class="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p class="text-sm font-bold text-red-800 tracking-tight">Wait! Please fix the errors on this step.</p>
          </div>
        </Transition>
        
        <div class="flex justify-between items-center">
          <button
            type="button"
            @click="prevStep"
            v-if="!isFirstStep"
            class="group px-8 py-4 text-sm font-black uppercase tracking-widest text-gray-400 hover:text-gray-900 transition-all flex items-center gap-3"
          >
            <svg class="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <div v-else></div>

          <button
            v-if="!isLastStep"
            type="button"
            @click="nextStep"
            class="px-10 py-4 bg-indigo-600 text-white text-xs font-black uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-1 active:translate-y-0 transition-all flex items-center gap-3"
          >
            Continue
            <svg class="w-5 h-5 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M9 5l7 7-7 7" />
            </svg>
          </button>
          
          <button
            v-else
            type="submit"
            class="px-10 py-4 bg-gray-900 text-white text-xs font-black uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-gray-200 hover:bg-black hover:-translate-y-1 active:translate-y-0 transition-all flex items-center gap-3"
          >
            Submit Form
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
            </svg>
          </button>
        </div>
      </div>
    </form>
  </div>
</template>
