# Quick Start Guide

## Installation

```bash
npm install zarrcore-js
```

## Basic Usage

```tsx
import React from 'react';
import { Form, RULES, combineRules } from 'zarrcore-js';

interface MyForm {
  name: string;
  email: string;
  age: number;
}

export default function MyComponent() {
  const initialValues: MyForm = {
    name: '',
    email: '',
    age: 0,
  };

  const validationRules = {
    name: RULES.required('Name is required'),
    email: combineRules(
      RULES.required('Email is required'),
      RULES.email('Invalid email format')
    ),
    age: RULES.min(18, 'Must be at least 18 years old'),
  };

  const handleSubmit = async (values: MyForm) => {
    console.log('Form submitted:', values);
  };

  return (
    <Form<MyForm>
      initialValues={initialValues}
      validationRules={validationRules}
      onSubmit={handleSubmit}
    >
      {(form) => (
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <input
            name="name"
            value={form.values.name}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            placeholder="Name"
          />
          {form.errors.name && <div>{form.errors.name}</div>}
          
          <input
            name="email"
            value={form.values.email}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            placeholder="Email"
          />
          {form.errors.email && <div>{form.errors.email}</div>}
          
          <button type="submit" disabled={form.isSubmitting}>
            Submit
          </button>
        </form>
      )}
    </Form>
  );
}
```

## Key Concepts

1. **Form Component**: Main wrapper that manages form state
2. **Validation Rules**: Define how fields should be validated
3. **Render Prop**: Access form state and methods via children function
4. **Automatic State Management**: Values, errors, and touched states are handled automatically
