import React from "react";
import {
    Form,
    FormActions,
    FormErrors,
    UseFormReturn,
    RULES,
    combineRules,
} from "zarrcore-js";

type ContactForm = {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    newsletter: boolean;
};

export default function Page() {
    const [isSubmitted, setIsSubmitted] = React.useState(false);

    const initialValues: ContactForm = {
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        newsletter: false,
    };

    const validationRules = {
        name: RULES.required("Nama wajib diisi"),

        email: combineRules(
            RULES.required("Email wajib diisi"),
            RULES.email("Format email tidak valid")
        ),

        subject: RULES.required("Subjek wajib diisi"),
        message: RULES.required("Pesan wajib diisi"),
        phone: RULES.phone("Nomor telepon tidak valid"),
    } as any;

    const handleSubmit = async (values: ContactForm) => {
        setIsSubmitted(true);
        console.log("Submit:", values);
    };

    return (
        <Form<ContactForm>
            initialValues={initialValues}
            validationRules={validationRules}
            onSubmit={handleSubmit}
            className="contact-form"
        >
            {(form) => (
                <>
                    <Fields form={form} isSubmitted={isSubmitted} />
                    <FormErrors errors={form.errors as Record<string, string>} />
                    <FormActions
                        onCancel={() => {
                            form.reset();
                            setIsSubmitted(false);
                        }}
                        submitText="Kirim Pesan"
                        cancelText="Reset"
                        isSubmitting={form.isSubmitting}
                    />
                </>
            )}
        </Form>
    );
}

import styles from "./index.module.css";

function Fields({ form, isSubmitted }: { form: UseFormReturn<ContactForm>; isSubmitted: boolean }) {
    const { values, errors, touched, handleChange, handleBlur } = form;

    const inputClass = (field: keyof ContactForm) =>
        `${styles.input} ${
            (touched[field] || isSubmitted) && errors[field] ? styles.inputError : ""
        }`;

    return (
        <div className={styles.fields}>
            {/* Name */}
            <div>
                <label className={styles.label}>Nama</label>
                <input
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={inputClass("name")}
                    placeholder="Nama"
                />
                {(touched.name || isSubmitted) && errors.name && (
                    <div className={styles.errorText}>{errors.name}</div>
                )}
            </div>

            {/* Email */}
            <div>
                <label className={styles.label}>Email</label>
                <input
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={inputClass("email")}
                    placeholder="Email"
                />
                {(touched.email || isSubmitted) && errors.email && (
                    <div className={styles.errorText}>{errors.email}</div>
                )}
            </div>

            {/* Phone */}
            <div>
                <label className={styles.label}>Telepon</label>
                <input
                    name="phone"
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={inputClass("phone")}
                    placeholder="Telepon"
                />
                {(touched.phone || isSubmitted) && errors.phone && (
                    <div className={styles.errorText}>{errors.phone}</div>
                )}
            </div>

            {/* Subject */}
            <div>
                <label className={styles.label}>Subjek</label>
                <input
                    name="subject"
                    value={values.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={inputClass("subject")}
                    placeholder="Subjek"
                />
                {(touched.subject || isSubmitted) && errors.subject && (
                    <div className={styles.errorText}>{errors.subject}</div>
                )}
            </div>

            {/* Message */}
            <div>
                <label className={styles.label}>Pesan</label>
                <textarea
                    name="message"
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`${inputClass("message")} ${styles.textarea}`}
                    placeholder="Pesan"
                />
                {(touched.message || isSubmitted) && errors.message && (
                    <div className={styles.errorText}>{errors.message}</div>
                )}
            </div>

            {/* Newsletter */}
            <label className={styles.checkbox}>
                <input
                    type="checkbox"
                    name="newsletter"
                    checked={values.newsletter}
                    onChange={handleChange}
                />
                Subscribe newsletter
            </label>
        </div>
    );
}