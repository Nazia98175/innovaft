'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'react-toastify';

const useContactUsForm = () => {
    const router = useRouter(); // <-- for navigation

    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        email: '',
        message: '',
    });

    const [errors, setErrors] = useState({
        name: '',
        mobile: '',
        email: '',
        message: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (errors[name as keyof typeof errors]) {
            setErrors((prev) => ({
                ...prev,
                [name]: '',
            }));
        }
    };

    const validateForm = () => {
        let valid = true;
        const newErrors = { name: '', mobile: '', email: '', message: '' };

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
            valid = false;
        }

        if (!formData.mobile.trim()) {
            newErrors.mobile = 'Mobile number is required';
            valid = false;
        } else if (!/^\d{10}$/.test(formData.mobile.trim())) {
            newErrors.mobile = 'Please enter a valid 10-digit mobile number';
            valid = false;
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
            valid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
            newErrors.email = 'Please enter a valid email address';
            valid = false;
        }

        setErrors(newErrors);
        return valid;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (validateForm()) {
            setIsSubmitting(true);

            // Simulate async action
            setTimeout(() => {
                console.log('Form submitted:', formData);
                toast.success('Form submitted successfully!');
                setFormData({ name: '', mobile: '', email: '', message: '' });

                // ✅ Redirect after 1.5 seconds
                setTimeout(() => {
                    router.push('/Thank-you');
                }, 1000);

                setIsSubmitting(false);
            }, 1000);
        }
    };

    return {
        formData,
        setFormData,
        errors,
        setErrors,
        isSubmitting,
        handleChange,
        handleSubmit,
    };
};

export default useContactUsForm;
