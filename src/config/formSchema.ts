/**
 * Form Schema Configuration with TypeScript
 * 
 * This file defines the structure of the user form fields with full type safety.
 * To add a new field, simply add a new object to the fields array.
 */

export interface ValidationRule {
    pattern: RegExp | null;
    message: string;
}

export interface FormField {
    name: string;
    label: string;
    type: string;
    required: boolean;
    validation: ValidationRule;
    placeholder: string;
}

export interface FormSchema {
    fields: FormField[];
}

export interface User {
    id?: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    email: string;
    [key: string]: string | undefined; // Allow dynamic fields
}

export const userFormSchema: FormSchema = {
    fields: [
        {
            name: 'firstName',
            label: 'First Name',
            type: 'text',
            required: true,
            validation: {
                pattern: /^[A-Za-z\s]{2,50}$/,
                message: 'First name must be 2-50 characters and contain only letters'
            },
            placeholder: 'Enter first name'
        },
        {
            name: 'lastName',
            label: 'Last Name',
            type: 'text',
            required: true,
            validation: {
                pattern: /^[A-Za-z\s]{2,50}$/,
                message: 'Last name must be 2-50 characters and contain only letters'
            },
            placeholder: 'Enter last name'
        },
        {
            name: 'phoneNumber',
            label: 'Phone Number',
            type: 'tel',
            required: true,
            validation: {
                pattern: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
                message: 'Please enter a valid phone number'
            },
            placeholder: '+1 (555) 123-4567'
        },
        {
            name: 'email',
            label: 'Email Address',
            type: 'email',
            required: true,
            validation: {
                pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: 'Please enter a valid email address'
            },
            placeholder: 'user@example.com'
        }
        // To add a new field, uncomment and customize:
        // {
        //   name: 'dateOfBirth',
        //   label: 'Date of Birth',
        //   type: 'date',
        //   required: false,
        //   validation: {
        //     pattern: null,
        //     message: 'Please enter a valid date'
        //   },
        //   placeholder: ''
        // }
    ]
};

/**
 * Get default values for the form based on schema
 */
export const getDefaultFormValues = (): Record<string, string> => {
    return userFormSchema.fields.reduce((acc, field) => {
        acc[field.name] = '';
        return acc;
    }, {} as Record<string, string>);
};

/**
 * Get validation rules for react-hook-form
 */
export const getValidationRules = (fieldName: string) => {
    const field = userFormSchema.fields.find(f => f.name === fieldName);
    if (!field) return {};

    const rules: {
        required: string | false;
        pattern?: {
            value: RegExp;
            message: string;
        };
    } = {
        required: field.required ? `${field.label} is required` : false
    };

    if (field.validation?.pattern) {
        rules.pattern = {
            value: field.validation.pattern,
            message: field.validation.message
        };
    }

    return rules;
};
