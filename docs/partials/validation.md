# Validation Rules

## Built-in Rules

The library provides comprehensive built-in validation rules:

```tsx
const RULES = {
  required: (message?: string) => ValidationRule<any>,
  email: (message?: string) => ValidationRule<string>,
  url: (message?: string) => ValidationRule<string>,
  minLength: (min: number, message?: string) => ValidationRule<string>,
  maxLength: (max: number, message?: string) => ValidationRule<string>,
  min: (min: number, message?: string) => ValidationRule<number>,
  max: (max: number, message?: string) => ValidationRule<number>,
  pattern: (pattern: RegExp, message?: string) => ValidationRule<string>,
  phone: (message?: string) => ValidationRule<string>,
  alphanumeric: (message?: string) => ValidationRule<string>,
  strongPassword: (message?: string) => ValidationRule<string>,
};
```

## Rule Examples

### Required Field
```tsx
name: RULES.required('Name is required')
```

### Email Validation
```tsx
email: RULES.email('Please enter a valid email')
```

### Length Validation
```tsx
password: RULES.minLength(8, 'Password must be at least 8 characters')
username: RULES.maxLength(20, 'Username too long')
```

### Number Validation
```tsx
age: RULES.min(18, 'Must be at least 18')
score: RULES.max(100, 'Maximum score is 100')
```

### Pattern Matching
```tsx
phone: RULES.phone('Invalid phone number')
customField: RULES.pattern(/^[A-Z]{3}$/, 'Must be 3 uppercase letters')
```

## Combining Rules

Use `combineRules` to apply multiple validations to a single field:

```tsx
const validationRules = {
  email: combineRules(
    RULES.required('Email is required'),
    RULES.email('Invalid email format')
  ),
  password: combineRules(
    RULES.required('Password is required'),
    RULES.minLength(8, 'Password must be at least 8 characters'),
    RULES.strongPassword('Password must include uppercase, lowercase, and numbers')
  ),
};
```

## Custom Validation

### Simple Custom Rule
```tsx
const validationRules = {
  username: {
    custom: (value: string) => {
      if (value.includes('admin')) {
        return 'Username cannot contain "admin"';
      }
      return undefined;
    }
  }
};
```

### Dependent Field Validation
```tsx
const validationRules = {
  confirmPassword: {
    custom: (value: string, formValues) => {
      if (value !== formValues.password) {
        return 'Passwords do not match';
      }
      return undefined;
    }
  }
};
```

### Async Validation
```tsx
const validationRules = {
  username: {
    custom: async (value: string) => {
      if (value.length < 3) return 'Username too short';
      
      // Simulate API call
      const exists = await checkUsernameExists(value);
      return exists ? 'Username already taken' : undefined;
    }
  }
};
```

## Conditional Validation

Apply validation rules based on other field values:

```tsx
const validationRules = {
  hasAccount: RULES.required(),
  email: {
    custom: (value: string, formValues) => {
      if (formValues.hasAccount && !value) {
        return 'Email required when creating account';
      }
      return undefined;
    }
  }
};
```

## Nested Form Validation

Handle nested object structures:

```tsx
interface UserForm {
  personal: {
    firstName: string;
    lastName: string;
  };
  contact: {
    email: string;
    phone: string;
  };
}

const validationRules = {
  'personal.firstName': RULES.required('First name required'),
  'personal.lastName': RULES.required('Last name required'),
  'contact.email': combineRules(
    RULES.required('Email required'),
    RULES.email('Invalid email')
  ),
  'contact.phone': RULES.phone('Invalid phone number'),
};
```
