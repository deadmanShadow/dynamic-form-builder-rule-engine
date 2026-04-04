import { z } from 'zod';
import type { FormField } from '../types/form';

export function generateZodSchema(fields: FormField[]) {
  const shape: Record<string, z.ZodTypeAny> = {};

  fields.forEach(field => {
    let validator: z.ZodTypeAny;

    switch (field.type) {
      case 'text':
        validator = z.string({
          required_error: `${field.label} is required`,
          invalid_type_error: `${field.label} must be a string`,
        });
        if (field.required) {
          validator = (validator as z.ZodString).min(1, { message: `${field.label} is required` });
        } else {
          validator = validator.optional().or(z.literal(''));
        }
        break;

      case 'number':
        validator = z.number({
          required_error: `${field.label} is required`,
          invalid_type_error: `${field.label} must be a number`,
        });
        if (!field.required) {
          validator = validator.optional().nullable();
        }
        break;

      case 'select':
        validator = z.string({
          required_error: `${field.label} is required`,
        });
        if (field.required) {
          validator = (validator as z.ZodString).min(1, { message: `${field.label} is required` });
        } else {
          validator = validator.optional().or(z.literal(''));
        }
        break;

      case 'checkbox':
        validator = z.boolean({
          required_error: `${field.label} is required`,
        });
        if (field.required) {
          validator = (validator as z.ZodBoolean).refine(val => val === true, {
            message: `${field.label} must be checked`,
          });
        } else {
          validator = validator.optional();
        }
        break;

      default:
        validator = z.any();
    }

    shape[field.name] = validator;
  });

  return z.object(shape);
}
