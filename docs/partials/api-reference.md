# API Reference

## Types

### ValidationRule<T>
```tsx
type ValidationRule<T> = {
  required?: boolean;
  min?: number;
  max?: number;
  pattern?: RegExp;
  custom?: (value: T) => string | undefined;
  message?: string;
};
```

### ValidationRules<T>
```tsx
type ValidationRules<T> = Partial<Record<keyof T, ValidationRule<T[keyof T]>>>;
```

### FormState<T>
```tsx
interface FormState<T> {
  values: T;                                    // Current form values
  errors: Partial<Record<keyof T, string>>;     // Validation errors
  touched: Partial<Record<keyof T, boolean>>;   // Field touched state
  isSubmitting: boolean;                        // Submitting state
}
```

### FormActionsType<T>
```tsx
interface FormActionsType<T> {
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  handleBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  setField: <K extends keyof T>(field: K, value: T[K]) => void;
  setFieldError: <K extends keyof T>(field: K, error?: string) => void;
  reset: () => void;
  validateAll: () => boolean;
  handleSubmit: (onSubmit: (values: T) => void | Promise<void>) => (e: React.FormEvent) => Promise<void>;
}
```

### UseFormReturn<T>
```tsx
type UseFormReturn<T> = FormState<T> & FormActionsType<T>;
```

## Hooks

### useForm<T>
```tsx
const form = useForm<T>(initialValues: T, validationRules?: ValidationRules<T>): UseFormReturn<T>
```

## Constants

### DEFAULT_MESSAGES
```tsx
const DEFAULT_MESSAGES = {
  required: (fieldName: string) => `${fieldName} is required`,
  email: () => 'Please enter a valid email address',
  minLength: (fieldName: string, min: number) => `${fieldName} must be at least ${min} characters`,
  maxLength: (fieldName: string, max: number) => `${fieldName} must be no more than ${max} characters`,
  min: (fieldName: string, min: number) => `${fieldName} must be at least ${min}`,
  max: (fieldName: string, max: number) => `${fieldName} must be no more than ${max}`,
  pattern: (fieldName: string) => `${fieldName} format is invalid`,
  url: () => 'Please enter a valid URL',
};
```

### PATTERNS
```tsx
const PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  URL: /^https?:\/\/.+/,
  PHONE: /^\+?[\d\s\-\(\)]+$/,
  ALPHANUMERIC: /^[a-zA-Z0-9]+$/,
  STRONG_PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
};
```

## Utility Functions

### getNestedValue
```tsx
getNestedValue(obj: any, path: string): any
```
Gets a nested value from an object using dot notation.

### setNestedValue
```tsx
setNestedValue(obj: any, path: string, value: any): void
```
Sets a nested value in an object using dot notation.

### isEmpty
```tsx
isEmpty(value: any): boolean
```
Checks if a value is empty (null, undefined, empty string, empty array, etc.).

### formatFieldName
```tsx
formatFieldName(name: string): string
```
Formats a field name for display (e.g., 'firstName' → 'First Name').

## Component Props

### FormProps<T>
```tsx
interface FormProps<T> {
  initialValues: T;
  validationRules?: ValidationRules<T>;
  onSubmit: (values: T) => void | Promise<void>;
  children: (form: UseFormReturn<T>) => ReactNode;
  className?: string;
  id?: string;
}
```

### FormErrorProps
```tsx
interface FormErrorProps {
  errors: Record<string, string>;
  className?: string;
}
```

### FormActionsProps
```tsx
interface FormActionsProps {
  onCancel?: () => void;
  cancelText?: string;
  submitText?: string;
  isSubmitting?: boolean;
  disabled?: boolean;
  className?: string;
}
```
