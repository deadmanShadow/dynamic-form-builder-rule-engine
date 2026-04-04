import type { FormField, FormRule, Condition } from '../types/form';

export function evaluateCondition(condition: Condition, formData: Record<string, any>, fields: FormField[]): boolean {
  const field = fields.find(f => f.id === condition.fieldId);
  if (!field) return false;

  const actualValue = formData[field.name];
  const expectedValue = condition.value;

  switch (condition.operator) {
    case 'equals':
      return actualValue === expectedValue;
    case 'not_equals':
      return actualValue !== expectedValue;
    case 'greater_than':
      return Number(actualValue) > Number(expectedValue);
    case 'less_than':
      return Number(actualValue) < Number(expectedValue);
    case 'contains':
      if (Array.isArray(actualValue)) {
        return actualValue.includes(expectedValue);
      }
      if (typeof actualValue === 'string') {
        return actualValue.includes(expectedValue);
      }
      return false;
    default:
      return false;
  }
}

export function evaluateRule(rule: FormRule, formData: Record<string, any>, fields: FormField[]): boolean {
  if (rule.conditions.length === 0) return false;

  const results = rule.conditions.map(c => evaluateCondition(c, formData, fields));

  if (rule.logicalOperator === 'AND') {
    return results.every(r => r === true);
  } else {
    return results.some(r => r === true);
  }
}

export function getFieldVisibility(fieldId: string, rules: FormRule[], formData: Record<string, any>, fields: FormField[]): boolean {
  // Find all rules targeting this field
  const targetingRules = rules.filter(r => r.targetFieldId === fieldId);
  
  // If no rules target this field, it's visible by default
  if (targetingRules.length === 0) return true;

  let isVisible = true;

  targetingRules.forEach(rule => {
    const isTriggered = evaluateRule(rule, formData, fields);

    if (rule.action === 'show') {
      // If any 'show' rule is triggered, it might become visible
      // If multiple rules exist, we need a strategy. Let's say if ANY show rule is met, it shows.
      if (isTriggered) isVisible = true;
      else isVisible = false; 
    } else if (rule.action === 'hide') {
      // If any 'hide' rule is triggered, it becomes hidden
      if (isTriggered) isVisible = false;
    }
  });

  return isVisible;
}
