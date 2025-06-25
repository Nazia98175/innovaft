'use client'
import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";

// Define types for the form data
interface FormData {
    name: string;
    email: string;
    phone: string;
    company: string;
    service: string[];
    description: string;
    referral: string[];
    customService: string;
    fileName?: string;
}

interface Errors {
    name?: string;
    email?: string;
    phone?: string;
    company?: string;
    service?: string;
    fileName?: string;
    [key: string]: string | undefined;
}

interface WindowSize {
    width: number;
    height: number;
}

type FormStep = 'contact-details' | 'services' | 'project-info' | 'confirmation';

export const useRequestCall = () => {
    const router = useRouter();
    const searchParams = useSearchParams();



    // Default to first step if no step in URL
    const urlStep = searchParams?.get('step') as FormStep || 'contact-details';
    const [currentStep, setCurrentStep] = useState<FormStep>(urlStep);
    const [showConfetti, setShowConfetti] = useState<boolean>(false);

    const [windowSize, setWindowSize] = useState<WindowSize>({
        width: typeof window !== 'undefined' ? window.innerWidth : 0,
        height: typeof window !== 'undefined' ? window.innerHeight : 0,
    });

    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: [],
        description: '',
        referral: [],
        customService: ''
    });

    const [errors, setErrors] = useState<Errors>({});

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const newUrl = new URL(window.location.href);
            newUrl.searchParams.set('step', currentStep);
            router.replace(newUrl.toString(), { scroll: false });
        }
    }, [currentStep, router]);

    useEffect(() => {
        const handleResize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const validateCurrentStep = (): boolean => {
        const newErrors: Errors = {};
        let isValid = true;

        if (currentStep === 'contact-details') {
            if (!formData.name) {
                newErrors.name = 'Name is required';
                isValid = false;
            }
            if (!formData.email) {
                newErrors.email = 'Email is required';
                isValid = false;
            }
            else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
                newErrors.email = 'Invalid email format';
                isValid = false;
            }
            if (!formData.phone) {
                newErrors.phone = 'Phone is required';
                isValid = false;
            }
            if (!formData.company) {
                newErrors.company = 'Company is required';
                isValid = false;
            }
        }

        if (currentStep === 'services') {
            if (formData.service.length === 0) {

                toast.error("Please select at least one service");
                isValid = false;
            }
        }

        if (currentStep === 'project-info') {
            if (!formData.fileName) {
                toast.error("Please upload a file");
                isValid = false;
            }
        }

        setErrors(newErrors);
        return isValid;
    };

    const goToNextStep = () => {
        if (!validateCurrentStep()) {
            return;
        }

        const steps: FormStep[] = ['contact-details', 'services', 'project-info', 'confirmation'];
        const currentIndex = steps.indexOf(currentStep);
        if (currentIndex < steps.length - 1) {
            setCurrentStep(steps[currentIndex + 1]);
        }
    };

    const goToPreviousStep = () => {
        const steps: FormStep[] = ['contact-details', 'services', 'project-info', 'confirmation'];
        const currentIndex = steps.indexOf(currentStep);

        if (currentIndex > 0) {
            setCurrentStep(steps[currentIndex - 1]);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ''
            });
        }
    };

    const handleServiceSelect = (service: string) => {
        setFormData(prev => ({
            ...prev,
            service: prev.service.includes(service)
                ? prev.service.filter(s => s !== service)
                : [...prev.service, service]
        }));

        // Clear service error when a service is selected
        if (errors.service) {
            setErrors(prev => ({
                ...prev,
                service: ''
            }));
        }
    };

    const handleReferralChange = (source: string) => {
        const updatedReferral = formData.referral.includes(source)
            ? formData.referral.filter(item => item !== source)
            : [...formData.referral, source];

        setFormData({
            ...formData,
            referral: updatedReferral
        });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFormData({
                ...formData,
                fileName: file.name
            });

            // Clear file error when a file is selected
            if (errors.fileName) {
                setErrors(prev => ({
                    ...prev,
                    fileName: ''
                }));
            }
        }
    };

    const handleSubmit = () => {
        if (!validateCurrentStep()) {
            return;
        }

        setShowConfetti(true);
        setTimeout(() => {
            setCurrentStep('confirmation');
        }, 1000);

        setTimeout(() => {
            setShowConfetti(false);
        }, 5000);
    };

    const handleGoToHome = () => {
        setShowConfetti(false);
        router.push('/');
    };

    return {
        formData,
        errors,
        currentStep,
        handleGoToHome,
        handleSubmit,
        handleReferralChange,
        handleServiceSelect,
        handleChange,
        handleFileChange,
        goToPreviousStep,
        goToNextStep,
        showConfetti,
        windowSize,
        setFormData,
        setShowConfetti
    };
};