'use client'
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { CompanyIcon, DevelopIcon, EmailIcon, PhoneIcon, ProfileIcon, SettingIcon, UploadIcon, WebIcon } from "./Icons";
import Confetti from 'react-confetti';
import { useRouter, useSearchParams } from 'next/navigation';

export default function ProjectQuoteForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const urlStep = parseInt(searchParams.get('step') || '1');
    const [step, setStep] = useState(urlStep);
    const [showConfetti, setShowConfetti] = useState(false);
    
    const [windowSize, setWindowSize] = useState({
        width: typeof window !== 'undefined' ? window.innerWidth : 0,
        height: typeof window !== 'undefined' ? window.innerHeight : 0,
    });

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        description: '',
        referral: []
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        // Update URL when step changes
        const newUrl = new URL(window.location.href);
        console.log(newUrl,"New url")
        newUrl.searchParams.set('step', step.toString());
        router.replace(newUrl.toString(), { scroll: false });
    }, [step, router]);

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

    const handleNext = () => {
        if (step === 1) {
            const newErrors = {};
            if (!formData.name) newErrors.name = 'Name is required';
            if (!formData.email) newErrors.email = 'Email is required';
            else if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = 'Invalid email format';
            if (!formData.phone) newErrors.phone = 'Phone is required';
            if (!formData.company) newErrors.company = 'Company is required';

            if (Object.keys(newErrors).length > 0) {
                setErrors(newErrors);
                toast.error('Please fill all required fields');
                return;
            }
        }

        if (step < 4) setStep(step + 1);
    };

    const handlePrev = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleChange = (e) => {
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

    const handleServiceSelect = (service) => {
        setFormData({
            ...formData,
            service
        });
    };

    const handleReferralChange = (source) => {
        const updatedReferral = formData.referral.includes(source)
            ? formData.referral.filter(item => item !== source)
            : [...formData.referral, source];

        setFormData({
            ...formData,
            referral: updatedReferral
        });
    };

    const handleSubmit = () => {
        setShowConfetti(true);
        setTimeout(() => {
            setShowConfetti(true);
            setStep(4);
        }, 1000);
        setShowConfetti(false);
    };

    const handleGoToHome = () => {
        router.push('/');
        // setStep(1)
    };

    return (
        <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12 relative">
            {showConfetti && (
                <Confetti
                    width={windowSize.width}
                    height={windowSize.height}
                    recycle={false}
                    numberOfPieces={500}
                    colors={['#4A3AFF', '#FF00CC', '#00CCFF', '#FFFFFF']}
                />
            )}

            <div className="max-w-xl w-full lg:max-w-2xl">
                <ToastContainer position="top-right" autoClose={3000} />

                <h2 className="text-2xl md:text-[34px] font-bold text-center text-black mb-2">
                    Get a project quote
                </h2>
                <p className="text-center text-[#6F6C90] mt-3 text-base md:text-lg">
                    Please fill the form below to receive a quote for your project.
                    <br className="hidden md:block" />
                    Feel free to add as much detail as needed.
                </p>

                <div
                    style={{ boxShadow: "0px 5px 16px 0px rgba(8, 15, 52, 0.06)" }}
                    className="bg-white rounded-2xl p-6 md:p-10 mt-10"
                >
                    <div className="flex items-center mb-6 overflow-x-auto justify-center">
                        {[1, 2, 3, 4].map((s, i) => (
                            <React.Fragment key={s}>
                                <div
                                    className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium ${step >= s
                                        ? "button text-white"
                                        : "bg-[#EFF0F6] text-[#6F6C90]"
                                        }`}
                                >
                                    {s}
                                </div>
                                {i < 3 && (
                                    <div className={`w-[60px] md:w-[98px] h-[6px] rounded-[40px] mx-2 ${step > s ? 'button' : 'bg-[#EFF0F6]'}`}></div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>

                    <div className="w-full h-[1px] bg-[#D9DBE9]"></div>

                    {step === 1 && (
                        <div className="mt-12 md:mt-[64px]">
                            <h3 className="text-[22px] md:text-[24px] font-semibold text-[#170F49]">
                                Contact details
                            </h3>
                            <p className="text-base md:text-[18px] text-[#6F6C90] mt-1">
                                Please enter your contact information.
                            </p>

                            <div className="space-y-4 mt-8 md:mt-10 mb-20">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="text-[#170F49] font-medium text-[16px] md:text-[18px]">
                                            Name <span className="text-red-500">*</span>
                                        </label>
                                        <div className={`flex mt-4 items-center border rounded-full ${errors.name ? 'border-red-500' : 'border-[#EFF0F6]'} px-4 py-3`}>
                                            <input
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                type="text"
                                                placeholder="John Carter"
                                                className="outline-none flex-grow bg-transparent text-sm md:text-base"
                                            />
                                            <span className="h-[28px]"><ProfileIcon /></span>
                                        </div>
                                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                                    </div>

                                    <div>
                                        <label className="text-[#170F49] font-medium text-[16px] md:text-[18px]">
                                            Email <span className="text-red-500">*</span>
                                        </label>
                                        <div className={`flex mt-4 gap-3 items-center border rounded-full ${errors.email ? 'border-red-500' : 'border-[#EFF0F6]'} px-4 py-3`}>
                                            <input
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                type="email"
                                                placeholder="example@email.com"
                                                className="outline-none flex-grow bg-transparent text-sm md:text-base"
                                            />
                                            <span className="h-[28px]"><EmailIcon /></span>
                                        </div>
                                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                    </div>

                                    <div className="md:col-span-1">
                                        <label className="text-[#170F49] font-medium text-[16px] md:text-[18px]">
                                            Phone Number <span className="text-red-500">*</span>
                                        </label>
                                        <div className={`flex mt-4 items-center border rounded-full ${errors.phone ? 'border-red-500' : 'border-[#EFF0F6]'} px-4 py-3`}>
                                            <input
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                type="tel"
                                                placeholder="+91 00000 00000"
                                                className="outline-none flex-grow bg-transparent text-sm md:text-base"
                                            />
                                            <span className="h-[28px]"> <PhoneIcon /></span>
                                        </div>
                                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                                    </div>

                                    <div className="md:col-span-1">
                                        <label className="text-[#170F49] font-medium text-[16px] md:text-[18px]">
                                            Company <span className="text-red-500">*</span>
                                        </label>
                                        <div className={`flex mt-4 items-center border rounded-full ${errors.company ? 'border-red-500' : 'border-[#EFF0F6]'} px-4 py-3`}>
                                            <input
                                                name="company"
                                                value={formData.company}
                                                onChange={handleChange}
                                                type="text"
                                                placeholder="Company Name"
                                                className="outline-none flex-grow bg-transparent text-sm md:text-base"
                                            />
                                            <span className="h-[28px]"><CompanyIcon /></span>
                                        </div>
                                        {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="mt-10 md:mt-15">
                            <h3 className="text-[22px] md:text-[24px] font-semibold text-[#170F49]">
                                Our Services
                            </h3>
                            <p className="text-base md:text-[18px] text-[#6F6C90] mt-2">
                                Please select which service you are interested in.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-10 md:pb-20 mt-8 md:mt-10">
                                {['Development', 'Web Design', 'Marketing', 'Other'].map((service) => (
                                    <button
                                        key={service}
                                        type="button"
                                        onClick={() => handleServiceSelect(service)}
                                        className={`border-2 rounded-xl py-4 cursor-pointer flex items-center justify-center gap-2 ${formData.service === service ? 'border-[#4A3AFF]' : 'border-[#EFF0F6] hover:border-[#4A3AFF]'}`}
                                    >
                                        <span className="h-[50px] w-[50px] md:h-[66px] md:w-[66px] bg-[#4A3AFF]/15 rounded-full flex items-center justify-center">
                                            {service === 'Development' && <DevelopIcon />}
                                            {service === 'Web Design' && <WebIcon />}
                                            {service === 'Marketing' && <WebIcon />}
                                            {service === 'Other' && <SettingIcon />}
                                        </span>
                                        {service}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="mt-8 md:mt-10 max-w-[698px] mx-auto">
                            <h3 className="text-[22px] md:text-[24px] font-semibold text-[#170F49]">
                                Tell us about your Project
                            </h3>
                            <p className="text-base md:text-[18px] text-[#6F6C90] mt-1">
                                Please select the project budget range you have in mind.
                            </p>

                            <div className="mt-5">
                                <label className="block text-[#170F49] font-medium text-base md:text-lg mb-4">
                                    Describe
                                </label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows={5}
                                    placeholder="Briefly describe your project..."
                                    className="w-full px-4 py-3 border border-[#EFF0F6] rounded-xl resize-none outline-none bg-[#FCFCFC] text-sm md:text-base"
                                />
                            </div>

                            <div className="mt-6">
                                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                                    <label style={{ boxShadow: '0px 2px 6px 0px #13124212' }} className="text-black/70 border-[#D2D2D3] py-3 ps-3 pe-7 justify-between border flex rounded-[50px] gap-8 text-base font-normal">
                                        Upload file
                                        <span><UploadIcon /></span>
                                        <input type="file" className="hidden" />
                                    </label>
                                    <span className="text-black/70 text-base font-normal">No file selected</span>
                                </div>
                            </div>

                            <div className="my-6 md:my-8">
                                <label className="block text-[#170F49] font-bold text-base md:text-2xl mb-3">
                                    How did you hear about us?
                                </label>
                                <div className="flex flex-wrap gap-3 md:gap-4">
                                    {["Blog", "Facebook", "LinkedIn", "Other", "Referral"].map((source) => (
                                        <label
                                            key={source}
                                            className="flex items-center gap-2 text-black/70 text-sm md:text-lg font-normal"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={formData.referral.includes(source)}
                                                onChange={() => handleReferralChange(source)}
                                                className="accent-[#4A3AFF]"
                                            />
                                            {source}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="mt-8 md:mt-10 text-center">
                            <div className="flex items-center justify-center mb-6 relative">
                                <Image src="/images/quote request.png" alt="Description" width={157} height={143} />
                                <div className="absolute -z-10 inset-0 flex items-center justify-center opacity-20">
                                    <div className="w-16 h-16 bg-[#4A3AFF]/10 rounded-full" />
                                </div>
                            </div>

                            <h3 className="text-[20px] md:text-[24px] font-semibold text-[#170F49]">
                                Thank you your quote request Was submitted
                            </h3>

                            <p className="mt-3 text-[#6F6C90] text-[15px] md:text-[16px] max-w-md mx-auto leading-relaxed">
                                Please review all the information you previously typed in the past steps,
                                and if all is okay, submit your message to receive a project quote in 24 –
                                48 hours.
                            </p>
                        </div>
                    )}
                </div>

                <div className="flex justify-end mt-8 gap-4">
                    {step > 1 && step < 4 && (
                        <button
                            type="button"
                            onClick={handlePrev}
                            className="gradient-border-button"
                        >
                            <p className="gradient-text">Previous step</p>
                        </button>
                    )}
                    {step === 4 && (
                        <button
                            type="button"
                            onClick={handleGoToHome}
                            className="button text-white px-10 py-5"
                        >
                            <p className="">Go to Home</p>
                        </button>
                    )}
                    {step < 4 && (
                        <button
                            type="button"
                            onClick={step === 3 ? handleSubmit : handleNext}
                            className="button text-white rounded-full px-10 py-4 ml-auto cursor-pointer text-sm md:text-base"
                        >
                            {step === 3 ? 'Submit' : 'Next step'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}