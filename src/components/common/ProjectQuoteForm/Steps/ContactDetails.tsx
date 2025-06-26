import React from 'react'
import { FormData, Errors } from '@/hooks/useRequestCall'
import { CompanyIcon, PhoneIcon, ProfileIcon, ServiceEmailIcon } from '../../Icons'

interface ContactDetailsProps {
    formData: FormData
    errors: Errors
    handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const ContactDetails: React.FC<ContactDetailsProps> = ({ formData, errors, handleChange }) => {
    return (
        <div className="mt-12 md:mt-[64px]">
            <h3 className="text-[22px] md:text-2xl font-semibold text-[#170F49]">Contact details</h3>
            <p className="text-base md:text-lg text-[#6F6C90] mt-1">
                Please enter your contact information.
            </p>

            <div className="space-y-4 mt-8 md:mt-10 mb-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                        <label className="text-[#170F49] font-medium text-base md:text-lg">
                            Name <span className="text-red-500">*</span>
                        </label>
                        <div
                            className={`flex mt-4 items-center border rounded-full ${errors.name ? 'border-red-500' : 'border-[#EFF0F6]'
                                } px-4 py-3`}
                        >
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                type="text"
                                placeholder="John Carter"
                                className="outline-none flex-grow bg-transparent text-sm md:text-base"
                            />
                            <span className="h-[28px]">
                                <ProfileIcon />
                            </span>
                        </div>
                        {errors.name && (
                            <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                        )}
                    </div>

                    <div>
                        <label className="text-[#170F49] font-medium text-base md:text-lg">
                            Email <span className="text-red-500">*</span>
                        </label>
                        <div
                            className={`flex mt-4 gap-3 items-center border rounded-full ${errors.email ? 'border-red-500' : 'border-[#EFF0F6]'
                                } px-4 py-3`}
                        >
                            <input
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                type="email"
                                placeholder="example@email.com"
                                className="outline-none flex-grow bg-transparent text-sm md:text-base"
                            />
                            <span className="h-[28px]">
                                <ServiceEmailIcon />
                            </span>
                        </div>
                        {errors.email && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div className="md:col-span-1">
                        <label className="text-[#170F49] font-medium text-base md:text-lg">
                            Phone Number <span className="text-red-500">*</span>
                        </label>
                        <div
                            className={`flex mt-4 items-center border rounded-full ${errors.phone ? 'border-red-500' : 'border-[#EFF0F6]'
                                } px-4 py-3`}
                        >
                            <input
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                type="tel"
                                placeholder="+91 00000 00000"
                                className="outline-none flex-grow bg-transparent text-sm md:text-base"
                            />
                            <span className="h-[28px]">
                                {' '}
                                <PhoneIcon />
                            </span>
                        </div>
                        {errors.phone && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.phone}
                            </p>
                        )}
                    </div>

                    <div className="md:col-span-1">
                        <label className="text-[#170F49] font-medium text-base md:text-lg">
                            Company <span className="text-red-500">*</span>
                        </label>
                        <div
                            className={`flex mt-4 items-center border rounded-full ${errors.company ? 'border-red-500' : 'border-[#EFF0F6]'
                                } px-4 py-3`}
                        >
                            <input
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                type="text"
                                placeholder="Company Name"
                                className="outline-none flex-grow bg-transparent text-sm md:text-base"
                            />
                            <span className="h-[28px]">
                                <CompanyIcon />
                            </span>
                        </div>
                        {errors.company && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.company}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactDetails