import React from 'react'
import { FormData, Errors } from '@/hooks/useRequestCall'
import { UploadIcon } from '@/components/common/Icons'

interface ProjectInfoProps {
    formData: FormData
    errors: Errors
    handleChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
    handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    handleReferralChange: (source: string) => void
}

const ProjectInfo = ({
    formData,
    errors,
    handleChange,
    handleFileChange,
    handleReferralChange,
}: ProjectInfoProps) => {
    return (
        <div className="mt-8 md:mt-10 max-w-[698px] mx-auto">
            <h3 className="text-[22px] md:text-2xl font-semibold text-[#170F49]">
                Tell us about your Project
            </h3>
            <p className="text-base md:text-lg text-[#6F6C90] mt-1">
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
                    <label
                        style={{ boxShadow: '0px 2px 6px 0px #13124212' }}
                        className="text-black/70 border-[#D2D2D3] py-3 ps-3 pe-7 justify-between border flex rounded-[10px] gap-8 text-base font-normal"
                    >
                        <span>
                            Upload file <span className="text-red-500">*</span>
                        </span>
                        <span>
                            <UploadIcon />
                        </span>
                        <input
                            type="file"
                            className="hidden"
                            onChange={handleFileChange}
                        />
                    </label>
                    <span className="text-black/70 text-base font-normal">
                        {formData.fileName || 'No file selected'}
                    </span>
                </div>
                {errors.fileName && (
                    <p className="text-red-500 text-xs mt-1">{errors.fileName}</p>
                )}
            </div>

            <div className="my-6 md:my-8">
                <label className="block text-[#170F49] font-bold text-base md:text-2xl mb-3">
                    How did you hear about us?
                </label>
                <div className="flex flex-wrap gap-3 md:gap-4">
                    {['Blog', 'Facebook', 'LinkedIn', 'Other', 'Referral'].map(
                        (source) => (
                            <label
                                key={source}
                                className="flex items-center gap-2 cursor-pointer group"
                            >
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        checked={formData.referral.includes(source)}
                                        onChange={() => handleReferralChange(source)}
                                        className="absolute opacity-0 h-0 w-0"
                                    />
                                    <div
                                        className={`w-5 h-5 flex items-center justify-center rounded-md border-2 transition-all duration-200
                    ${formData.referral.includes(source)
                                                ? 'bg-[#4A3AFF] border-[#4A3AFF]'
                                                : 'border-[#D9DBE9] group-hover:border-[#4A3AFF]'
                                            }`}
                                    >
                                        {formData.referral.includes(source) && (
                                            <svg
                                                className="w-3 h-3 text-white"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        )}
                                    </div>
                                </div>
                                <span
                                    className={`text-sm md:text-lg transition-colors duration-200
                    ${formData.referral.includes(source)
                                            ? 'text-[#4A3AFF] font-medium'
                                            : 'text-[#6F6C90]'
                                        }`}
                                >
                                    {source}
                                </span>
                            </label>
                        )
                    )}
                </div>
            </div>
        </div>
    )
}

export default ProjectInfo