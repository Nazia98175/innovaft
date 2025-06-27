'use client'
import useContactUsForm from '@/hooks/UseContactUsForm';

const ContactUsForm = () => {
    const { formData,
        setFormData,
        errors,
        setErrors,
        isSubmitting,
        handleChange,
        handleSubmit,
    } = useContactUsForm()


    return (
        <>
            <form
                onSubmit={handleSubmit}
                className="w-full z-10 relative md:w-6/12 bg-[#F3F5FA] rounded-2xl px-4 space-y-4 h-full p-6"
            >
                {/* Name and Mobile */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="w-full">
                        {/* <label className="block text-sm font-medium text-black mb-1">
                            Name <span className="text-red-500">*</span>
                        </label> */}
                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            type="text"
                            placeholder="Name"
                            className={`w-full px-5 h-14 rounded-full bg-white outline-none text-base border-[0.5px] border-[#1111111A] font-normal ${errors.name ? "border border-red-500" : ""
                                }`}
                        />
                        {errors.name && (
                            <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                        )}
                    </div>

                    <div className="w-full">
                        {/* <label className="block text-sm font-medium text-black mb-1">
                            Mobile no. <span className="text-red-500">*</span>
                        </label> */}
                        <input
                            name="mobile"
                            value={formData.mobile}
                            onChange={handleChange}
                            type="text"
                            placeholder="Mobile no."
                            className={`w-full px-5 h-14 border-[0.5px] border-[#1111111A] py-4 rounded-full bg-white outline-none text-base font-normal text-[#01030A] ${errors.mobile ? "border border-red-500" : ""
                                }`}
                        />
                        {errors.mobile && (
                            <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
                        )}
                    </div>
                </div>

                {/* Email */}
                <div>
                    {/* <label className="block text-sm font-medium text-black mb-1">
                        Email <span className="text-red-500">*</span>
                    </label> */}
                    <input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        type="email"
                        placeholder="Email"
                        className={`w-full px-5 h-14 rounded-full bg-white outline-none text-base font-normal text-[#01030A] border-[0.5px] border-[#1111111A] ${errors.email ? "border border-red-500" : ""
                            }`}
                    />
                    {errors.email && (
                        <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                    )}
                </div>

                {/* Message */}
                <div>
                    {/* <label className="block text-sm font-medium text-black mb-1">
                        Message
                    </label> */}
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        // rows="4"
                        placeholder="Write your message..."
                        className={`w-full px-4 py-4 rounded-2xl bg-white outline-none text-base font-normal text-[#01030A] border-[0.5px] border-[#1111111A] resize-none  min-h-[116px] ${errors.message ? "border border-red-500" : ""
                            }`}
                    ></textarea>
                    {errors.message && (
                        <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                    )}
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-3 md:py-4 font-bold text-base rounded-[500px] text-white button transition duration-200 ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                        }`}
                >
                    {isSubmitting ? "Submitting..." : "Submit"}
                </button>
            </form>
        </>
    )
}

export default ContactUsForm
