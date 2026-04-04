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
}

export interface FormRule {
  id: string;
  fieldId: string;
  condition: 'equals' | 'not_equals' | 'greater_than' | 'less_than';
  value: any;
  action: 'show' | 'hide' | 'set_value';
  targetFieldId: string;
  targetValue?: any;
}

export interface FormSchema {
  fields: FormField[];
  rules: FormRule[];
}
