<script setup lang="ts">
import { useFormStore } from '../stores/form';
import type { FormRule, ConditionOperator, RuleAction, LogicalOperator } from '../types/form';
import { v4 as uuidv4 } from 'uuid';
import EmptyState from './EmptyState.vue';

const formStore = useFormStore();

const addRule = () => {
  const newRule: FormRule = {
    id: uuidv4(),
    logicalOperator: 'AND',
    conditions: [{ id: uuidv4(), fieldId: '', operator: 'equals', value: '' }],
    action: 'show',
    targetFieldId: '',
  };
  formStore.addRule(newRule);
};

const removeRule = (ruleId: string) => {
  formStore.removeRule(ruleId);
};

const addCondition = (ruleId: string) => {
  const rule = formStore.rules.find(r => r.id === ruleId);
  if (rule) {
    rule.conditions.push({ id: uuidv4(), fieldId: '', operator: 'equals', value: '' });
  }
};

const removeCondition = (ruleId: string, conditionId: string) => {
  const rule = formStore.rules.find(r => r.id === ruleId);
  if (rule) {
    rule.conditions = rule.conditions.filter(c => c.id !== conditionId);
    if (rule.conditions.length === 0) {
      removeRule(ruleId);
    }
  }
};

const operators: { value: ConditionOperator; label: string }[] = [
  { value: 'equals', label: 'Equals' },
  { value: 'not_equals', label: 'Not Equals' },
  { value: 'greater_than', label: 'Greater Than' },
  { value: 'less_than', label: 'Less Than' },
  { value: 'contains', label: 'Contains' },
];

const actions: { value: RuleAction; label: string }[] = [
  { value: 'show', label: 'Show' },
  { value: 'hide', label: 'Hide' },
];

const logicalOps: { value: LogicalOperator; label: string }[] = [
  { value: 'AND', label: 'All conditions must be met (AND)' },
  { value: 'OR', label: 'Any condition can be met (OR)' },
];
</script>

<template>
  <div class="space-y-6 p-6">
    <div class="flex justify-between items-center mb-8">
      <h2 class="text-lg font-black text-gray-900 tracking-tight uppercase">Logic Rules</h2>
      <button
        @click="addRule"
        class="text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:text-white flex items-center gap-1.5 px-3 py-2 bg-indigo-50 hover:bg-indigo-600 rounded-xl transition-all shadow-sm"
      >
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4" />
        </svg>
        New Rule
      </button>
    </div>

    <EmptyState 
      v-if="formStore.rules.length === 0"
      title="No rules defined"
      description="Create smart conditional logic to show or hide fields based on user input."
    >
      <template #action>
        <button 
          @click="addRule"
          class="px-6 py-2.5 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
        >
          Create First Rule
        </button>
      </template>
    </EmptyState>

    <div v-else class="space-y-4 animate-in fade-in slide-in-from-right-4 duration-500">
      <div v-for="rule in formStore.rules" :key="rule.id" class="p-4 bg-white border border-gray-200 rounded-xl shadow-sm space-y-4 relative group">
        <button
          @click="removeRule(rule.id)"
          class="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>

        <!-- Rule Action -->
        <div class="flex flex-wrap items-center gap-2 text-sm">
          <span class="font-medium text-gray-500">Action:</span>
          <select v-model="rule.action" class="px-2 py-1 bg-gray-50 border border-gray-200 rounded text-xs font-bold text-indigo-600">
            <option v-for="a in actions" :key="a.value" :value="a.value">{{ a.label }}</option>
          </select>
          <span class="font-medium text-gray-500">field</span>
          <select v-model="rule.targetFieldId" class="px-2 py-1 bg-gray-50 border border-gray-200 rounded text-xs font-bold text-gray-700">
            <option value="" disabled>Select Target...</option>
            <option v-for="f in formStore.fields" :key="f.id" :value="f.id">{{ f.label }}</option>
          </select>
          <span class="font-medium text-gray-500">if...</span>
        </div>

        <!-- Logical Operator -->
        <div v-if="rule.conditions.length > 1" class="pt-2 border-t border-gray-50">
          <select v-model="rule.logicalOperator" class="w-full px-2 py-1.5 bg-indigo-50 border border-indigo-100 rounded text-xs font-medium text-indigo-700">
            <option v-for="op in logicalOps" :key="op.value" :value="op.value">{{ op.label }}</option>
          </select>
        </div>

        <!-- Conditions -->
        <div class="space-y-3">
          <div v-for="cond in rule.conditions" :key="cond.id" class="flex gap-2 items-start bg-gray-50 p-3 rounded-lg relative group/cond">
            <div class="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <select v-model="cond.fieldId" class="px-2 py-1.5 bg-white border border-gray-200 rounded text-xs">
                <option value="" disabled>Field...</option>
                <option v-for="f in formStore.fields" :key="f.id" :value="f.id">{{ f.label }}</option>
              </select>
              <select v-model="cond.operator" class="px-2 py-1.5 bg-white border border-gray-200 rounded text-xs">
                <option v-for="o in operators" :key="o.value" :value="o.value">{{ o.label }}</option>
              </select>
              <input
                type="text"
                v-model="cond.value"
                placeholder="Value..."
                class="px-2 py-1.5 bg-white border border-gray-200 rounded text-xs"
              />
            </div>
            <button
              @click="removeCondition(rule.id, cond.id)"
              v-if="rule.conditions.length > 1"
              class="mt-1.5 text-gray-300 hover:text-red-400 opacity-0 group-hover/cond:opacity-100 transition-opacity"
            >
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <button
          @click="addCondition(rule.id)"
          class="w-full py-2 text-[10px] font-bold text-gray-400 hover:text-indigo-500 hover:bg-indigo-50 border border-dashed border-gray-200 rounded-lg transition-all"
        >
          + ADD CONDITION
        </button>
      </div>
    </div>
  </div>
</template>
