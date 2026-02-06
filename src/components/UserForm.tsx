
import { useForm, FieldValues } from 'react-hook-form';
import { userFormSchema, getValidationRules, User } from '../config/formSchema';
import './UserForm.css';

interface UserFormProps {
    defaultValues?: Partial<User>;
    onSubmit: (data: FieldValues) => void;
    onCancel?: () => void;
    isLoading?: boolean;
    submitLabel?: string;
}

/**
 * Dynamic User Form Component
 * 
 * This component automatically renders form fields based on the schema configuration.
 * No code changes needed when adding new fields - just update formSchema.ts
 */
const UserForm: React.FC<UserFormProps> = ({
    defaultValues = {},
    onSubmit,
    onCancel,
    isLoading = false,
    submitLabel = 'Submit'
}) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm({
        defaultValues
    });

    const handleFormSubmit = (data: FieldValues) => {
        onSubmit(data);
    };

    const handleReset = () => {
        reset();
        if (onCancel) onCancel();
    };

    return (
        <form onSubmit={handleSubmit(handleFormSubmit)} className="user-form">
            <div className="form-grid">
                {userFormSchema.fields.map((field) => (
                    <div key={field.name} className="form-field">
                        <label htmlFor={field.name} className="form-label">
                            {field.label}
                            {field.required && <span className="required-indicator">*</span>}
                        </label>
                        <input
                            id={field.name}
                            type={field.type}
                            placeholder={field.placeholder}
                            className={`form-input ${errors[field.name] ? 'error' : ''}`}
                            disabled={isLoading}
                            {...register(field.name, getValidationRules(field.name))}
                        />
                        {errors[field.name] && (
                            <span className="error-message">
                                {errors[field.name]?.message as string}
                            </span>
                        )}
                    </div>
                ))}
            </div>

            <div className="form-actions">
                <button
                    type="button"
                    onClick={handleReset}
                    className="btn btn-secondary"
                    disabled={isLoading}
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <span className="spinner"></span>
                            Processing...
                        </>
                    ) : (
                        submitLabel
                    )}
                </button>
            </div>
        </form>
    );
};

export default UserForm;
