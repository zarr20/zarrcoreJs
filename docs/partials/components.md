# Components Reference

## Form Component

The main form wrapper that provides form state and validation.

### Props

```tsx
interface FormProps<T> {
  initialValues: T;                    // Initial form values
  validationRules?: ValidationRules<T>; // Validation rules object
  onSubmit: (values: T) => void | Promise<void>; // Submit handler
  children: (form: UseFormReturn<T>) => ReactNode; // Render prop
  className?: string;                   // CSS class
  id?: string;                         // Form ID
}
```

### Usage

```tsx
<Form<MyForm>
  initialValues={initialValues}
  validationRules={validationRules}
  onSubmit={handleSubmit}
  className="my-form"
>
  {(form) => (
    // Your form fields here
  )}
</Form>
```

## FormErrors Component

Displays all form errors in a list format.

### Props

```tsx
interface FormErrorProps {
  errors: Record<string, string>; // Error messages object
  className?: string;             // CSS class
}
```

### Usage

```tsx
<FormErrors 
  errors={form.errors as Record<string, string>} 
  className="error-list"
/>
```

## FormActions Component

Provides standard form action buttons (Submit/Cancel).

### Props

```tsx
interface FormActionsProps {
  onCancel?: () => void;    // Cancel handler
  cancelText?: string;      // Cancel button text
  submitText?: string;      // Submit button text
  isSubmitting?: boolean;   // Submitting state
  disabled?: boolean;        // Disabled state
  className?: string;        // CSS class
}
```

### Usage

```tsx
<FormActions
  onCancel={() => form.reset()}
  submitText="Submit"
  cancelText="Cancel"
  isSubmitting={form.isSubmitting}
/>
```
