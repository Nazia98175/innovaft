'use client';
import { useState } from 'react';

type FormData = {
    name: string;
    mobile: string;
    email: string;
    message: string;
};

type FormErrors = {
    name: string;
    mobile: string;
    email: string;
    message: string;
};

const useContactUsForm = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        mobile: '',
        email: '',
        message: '',
    });

    const [errors, setErrors] = useState<FormErrors>({
        name: '',
        mobile: '',
        email: '',
        message: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        if (name === 'mobile') {
            const numericValue = value.replace(/\D/g, '').slice(0, 10);
            setFormData(prev => ({ ...prev, [name]: numericValue }));

            if (errors.mobile) {
                setErrors(prev => ({ ...prev, mobile: '' }));
            }
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));

            if (errors[name as keyof FormErrors]) {
                setErrors(prev => ({ ...prev, [name]: '' }));
            }
        }
    };

    const validateForm = (): boolean => {
        let isValid = true;
        const newErrors: FormErrors = {
            name: '',
            mobile: '',
            email: '',
            message: '',
        };

        // Name validation
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
            isValid = false;
        }

        // Mobile validation
        if (!formData.mobile.trim()) {
            newErrors.mobile = 'Mobile number is required';
            isValid = false;
        } else if (formData.mobile.length !== 10) {
            newErrors.mobile = 'Mobile number must be 10 digits';
            isValid = false;
        }

        // Email validation
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
            isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const isValid = validateForm();
        if (!isValid) return;

        setIsSubmitting(true);

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            setFormData({ name: '', mobile: '', email: '', message: '' });
            setIsSuccess(true);
            setTimeout(() => setIsSuccess(false), 3000);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        formData,
        errors,
        isSubmitting,
        isSuccess,
        handleChange,
        handleSubmit,
    };
};

export default useContactUsForm;