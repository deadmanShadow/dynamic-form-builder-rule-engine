export type FieldType = 'text' | 'number' | 'select' | 'checkbox';

export interface Option {
  label: string;
  value: string | number;
}

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  name: string;
  placeholder?: string;
  defaultValue?: any;
  options?: Option[]; // For select type
  required?: boolean;
  stepId?: string; // Which step this field belongs to
}

export type ConditionOperator = 'equals' | 'not_equals' | 'greater_than' | 'less_than' | 'contains';

export interface Condition {
  id: string;
  fieldId: string; // The field to check
  operator: ConditionOperator;
  value: any; // The value to compare against
}

export type RuleAction = 'show' | 'hide' | 'set_value';
export type LogicalOperator = 'AND' | 'OR';

export interface FormRule {
  id: string;
  logicalOperator: LogicalOperator;
  conditions: Condition[];
  action: RuleAction;
  targetFieldId: string; // The field to apply the action to
  targetValue?: any; // Used if action is 'set_value'
}

export interface FormStep {
  id: string;
  title: string;
  description?: string;
  order: number;
}

export interface FormSchema {
  fields: FormField[];
  rules: FormRule[];
  steps: FormStep[];
}
