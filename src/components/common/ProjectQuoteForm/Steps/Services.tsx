import React from 'react'
import { FormData, Errors } from '@/hooks/useRequestCall'
import { DevelopIcon,  ServiceWebDesign,  SettingIcon, WebIcon } from '@/components/common/Icons'

interface ServicesProps {
    formData: FormData
    errors: Errors
    handleServiceSelect: (service: string) => void
}

const Services: React.FC<ServicesProps> = ({ formData, errors, handleServiceSelect }) => {
    return (
        <div className="mt-10 md:mt-15">
            <h3 className="text-[22px] md:text-2xl font-semibold text-[#170F49]">Our Services</h3>
            <p className="text-base md:text-lg text-[#6F6C90] mt-2">
                Please select which services you are interested in (select multiple).
            </p>

            {errors.service && (
                <p className="text-red-500 text-sm mt-2">{errors.service}</p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-10 md:pb-20 mt-8 md:mt-10">
                {['Development', 'Web Design', 'Marketing', 'Other'].map((service) => (
                    <button
                        key={service}
                        type="button"
                        onClick={() => handleServiceSelect(service)}
                        className={`border-2 rounded-[90px] py-4 cursor-pointer flex items-center justify-center gap-2 ${formData.service.includes(service)
                                ? 'border-[#4A3AFF] bg-[#4A3AFF]/10'
                                : 'border-[#EFF0F6] hover:border-[#4A3AFF]'
                            }`}
                    >
                        <span
                            className={`h-[50px] w-[50px] md:h-[66px] md:w-[66px] rounded-full flex items-center justify-center ${formData.service.includes(service)
                                    ? 'bg-[#4A3AFF]/20'
                                    : 'bg-[#4A3AFF]/15'
                                }`}
                        >
                            {service === 'Development' && <DevelopIcon />}
                            {service === 'Marketing' && <WebIcon />}
                            {service === 'Web Design' && <ServiceWebDesign />}
                            {service === 'Other' && <SettingIcon />}
                        </span>
                        {service}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default Services