# Usage Examples

## Complete Contact Form

```tsx
import React, { useState } from 'react';
import {
  Form,
  FormActions,
  FormErrors,
  UseFormReturn,
  RULES,
  combineRules,
} from 'zarrcore-js';
import styles from './contact-form.module.css';

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  newsletter: boolean;
}

export default function ContactFormPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const initialValues: ContactForm = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    newsletter: false,
  };

  const validationRules = {
    name: RULES.required('Name is required'),
    email: combineRules(
      RULES.required('Email is required'),
      RULES.email('Invalid email format')
    ),
    subject: RULES.required('Subject is required'),
    message: RULES.required('Message is required'),
    phone: RULES.phone('Invalid phone number'),
  };

  const handleSubmit = async (values: ContactForm) => {
    setIsSubmitted(true);
    try {
      await submitContactForm(values);
      alert('Form submitted successfully!');
    } catch (error) {
      alert('Submission failed. Please try again.');
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Contact Us</h1>
        
        <Form<ContactForm>
          initialValues={initialValues}
          validationRules={validationRules}
          onSubmit={handleSubmit}
          className="contact-form"
        >
          {(form) => (
            <>
              <ContactFields form={form} isSubmitted={isSubmitted} />
              <FormErrors errors={form.errors as Record<string, string>} />
              <FormActions
                onCancel={() => {
                  form.reset();
                  setIsSubmitted(false);
                }}
                submitText="Send Message"
                cancelText="Reset"
                isSubmitting={form.isSubmitting}
              />
            </>
          )}
        </Form>
      </div>
    </div>
  );
}

function ContactFields({ form, isSubmitted }: { 
  form: UseFormReturn<ContactForm>; 
  isSubmitted: boolean;
}) {
  const { values, errors, touched, handleChange, handleBlur } = form;

  const inputClass = (field: keyof ContactForm) =>
    `${styles.input} ${
      (touched[field] || isSubmitted) && errors[field] ? styles.inputError : ''
    }`;

  return (
    <div className={styles.fields}>
      {/* Name Field */}
      <div>
        <label className={styles.label}>Name</label>
        <input
          name="name"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          className={inputClass('name')}
          placeholder="Your name"
        />
        {(touched.name || isSubmitted) && errors.name && (
          <div className={styles.errorText}>{errors.name}</div>
        )}
      </div>

      {/* Email Field */}
      <div>
        <label className={styles.label}>Email</label>
        <input
          name="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          className={inputClass('email')}
          placeholder="your@email.com"
        />
        {(touched.email || isSubmitted) && errors.email && (
          <div className={styles.errorText}>{errors.email}</div>
        )}
      </div>

      {/* Phone Field */}
      <div>
        <label className={styles.label}>Phone</label>
        <input
          name="phone"
          value={values.phone}
          onChange={handleChange}
          onBlur={handleBlur}
          className={inputClass('phone')}
          placeholder="+1234567890"
        />
        {(touched.phone || isSubmitted) && errors.phone && (
          <div className={styles.errorText}>{errors.phone}</div>
        )}
      </div>

      {/* Subject Field */}
      <div>
        <label className={styles.label}>Subject</label>
        <input
          name="subject"
          value={values.subject}
          onChange={handleChange}
          onBlur={handleBlur}
          className={inputClass('subject')}
          placeholder="Message subject"
        />
        {(touched.subject || isSubmitted) && errors.subject && (
          <div className={styles.errorText}>{errors.subject}</div>
        )}
      </div>

      {/* Message Field */}
      <div>
        <label className={styles.label}>Message</label>
        <textarea
          name="message"
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`${inputClass('message')} ${styles.textarea}`}
          placeholder="Your message here..."
          rows={5}
        />
        {(touched.message || isSubmitted) && errors.message && (
          <div className={styles.errorText}>{errors.message}</div>
        )}
      </div>

      {/* Newsletter Checkbox */}
      <label className={styles.checkbox}>
        <input
          type="checkbox"
          name="newsletter"
          checked={values.newsletter}
          onChange={handleChange}
        />
        Subscribe to our newsletter
      </label>
    </div>
  );
}
```

## User Registration Form

```tsx
import React from 'react';
import { Form, RULES, combineRules } from 'zarrcore-js';

interface RegistrationForm {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

export default function RegistrationForm() {
  const initialValues: RegistrationForm = {
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: false,
  };

  const validationRules = {
    username: combineRules(
      RULES.required('Username is required'),
      RULES.minLength(3, 'Username must be at least 3 characters'),
      RULES.maxLength(20, 'Username too long'),
      RULES.alphanumeric('Username must be alphanumeric')
    ),
    email: combineRules(
      RULES.required('Email is required'),
      RULES.email('Invalid email format')
    ),
    password: combineRules(
      RULES.required('Password is required'),
      RULES.minLength(8, 'Password must be at least 8 characters'),
      RULES.strongPassword('Password must include uppercase, lowercase, and numbers')
    ),
    confirmPassword: {
      custom: (value: string, formValues: RegistrationForm) => {
        if (value !== formValues.password) {
          return 'Passwords do not match';
        }
        return undefined;
      }
    },
    terms: {
      custom: (value: boolean) => {
        if (!value) {
          return 'You must accept the terms and conditions';
        }
        return undefined;
      }
    }
  };

  const handleSubmit = async (values: RegistrationForm) => {
    // Handle registration logic
    console.log('Registration:', values);
  };

  return (
    <Form<RegistrationForm>
      initialValues={initialValues}
      validationRules={validationRules}
      onSubmit={handleSubmit}
    >
      {(form) => (
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <div>
            <label>Username</label>
            <input
              name="username"
              value={form.values.username}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
            />
            {form.errors.username && <div>{form.errors.username}</div>}
          </div>

          <div>
            <label>Email</label>
            <input
              name="email"
              value={form.values.email}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
            />
            {form.errors.email && <div>{form.errors.email}</div>}
          </div>

          <div>
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.values.password}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
            />
            {form.errors.password && <div>{form.errors.password}</div>}
          </div>

          <div>
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={form.values.confirmPassword}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
            />
            {form.errors.confirmPassword && <div>{form.errors.confirmPassword}</div>}
          </div>

          <div>
            <label>
              <input
                type="checkbox"
                name="terms"
                checked={form.values.terms}
                onChange={form.handleChange}
              />
              I accept the terms and conditions
            </label>
            {form.errors.terms && <div>{form.errors.terms}</div>}
          </div>

          <button type="submit" disabled={form.isSubmitting}>
            Register
          </button>
        </form>
      )}
    </Form>
  );
}
```

## Multi-Step Form

```tsx
import React, { useState } from 'react';
import { Form, RULES, combineRules } from 'zarrcore-js';

interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

interface AddressInfo {
  street: string;
  city: string;
  state: string;
  zipCode: string;
}

interface CompleteForm extends PersonalInfo, AddressInfo {}

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<CompleteForm>>({});

  const personalInfoValidation = {
    firstName: RULES.required('First name required'),
    lastName: RULES.required('Last name required'),
    email: combineRules(
      RULES.required('Email required'),
      RULES.email('Invalid email')
    ),
    phone: RULES.phone('Invalid phone number'),
  };

  const addressValidation = {
    street: RULES.required('Street address required'),
    city: RULES.required('City required'),
    state: RULES.required('State required'),
    zipCode: RULES.pattern(/^\d{5}(-\d{4})?$/, 'Invalid ZIP code'),
  };

  const handlePersonalSubmit = (values: PersonalInfo) => {
    setFormData({ ...formData, ...values });
    setStep(2);
  };

  const handleAddressSubmit = (values: AddressInfo) => {
    const completeData = { ...formData, ...values } as CompleteForm;
    console.log('Complete form data:', completeData);
    // Handle final submission
  };

  const goBack = () => setStep(1);

  return (
    <div>
      {step === 1 && (
        <Form<PersonalInfo>
          initialValues={formData as PersonalInfo}
          validationRules={personalInfoValidation}
          onSubmit={handlePersonalSubmit}
        >
          {(form) => (
            <div>
              <h2>Personal Information</h2>
              {/* Personal info fields */}
              <button type="submit">Next</button>
            </div>
          )}
        </Form>
      )}

      {step === 2 && (
        <Form<AddressInfo>
          initialValues={formData as AddressInfo}
          validationRules={addressValidation}
          onSubmit={handleAddressSubmit}
        >
          {(form) => (
            <div>
              <h2>Address Information</h2>
              {/* Address fields */}
              <button type="button" onClick={goBack}>Back</button>
              <button type="submit">Submit</button>
            </div>
          )}
        </Form>
      )}
    </div>
  );
}
```
