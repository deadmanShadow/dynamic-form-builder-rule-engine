import { z } from 'zod';
import type { FormField } from '../types/form';

export function generateZodSchema(fields: FormField[]) {
  const shape: Record<string, z.ZodTypeAny> = {};

  fields.forEach(field => {
    let validator: z.ZodTypeAny;

    switch (field.type) {
      case 'text':
        validator = z.string();
        if (field.required) {
          validator = (validator as z.ZodString).min(1, { message: `${field.label} is required` });
        } else {
          validator = validator.optional().or(z.literal('').nullable());
        }
        break;

      case 'number':
        validator = z.preprocess(
          (val) => (val === '' || val === null ? undefined : Number(val)),
          z.number()
        );
        if (field.required) {
          validator = validator.refine((val) => val !== undefined && val !== null, {
            message: `${field.label} is required`,
          });
        } else {
          validator = validator.optional().nullable();
        }
        break;

      case 'select':
        validator = z.string();
        if (field.required) {
          validator = (validator as z.ZodString).min(1, { message: `${field.label} is required` });
        } else {
          validator = validator.optional().or(z.literal('').nullable());
        }
        break;

      case 'checkbox':
        validator = z.boolean();
        if (field.required) {
          validator = (validator as z.ZodBoolean).refine(val => val === true, {
            message: `${field.label} must be checked`,
          });
        } else {
          validator = validator.optional().nullable();
        }
        break;

      default:
        validator = z.any();
    }

    shape[field.name] = validator;
  });

  return z.object(shape);
}
