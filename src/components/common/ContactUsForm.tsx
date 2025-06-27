'use client'
import useContactUsForm from '@/hooks/UseContactUsForm';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const ContactUsForm = () => {
    const { formData,
        setFormData,
        errors,
        setErrors,
        isSubmitting,
        handleChange,
        handleSubmit: originalHandleSubmit,
    } = useContactUsForm();

    const [showSuccess, setShowSuccess] = useState(false);

    // Modified handleSubmit to trigger success state
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await originalHandleSubmit(e);
            setShowSuccess(true);
        } catch (error) {
            // Errors will be handled by useContactUsForm
        }
    };

    // Animation variants
    const formVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        },
        exit: {
            opacity: 0,
            y: -20,
            transition: { duration: 0.5 }
        }
    };

    const successVariants = {
        hidden: { scale: 0.8, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                delay: 0.3
            }
        }
    };

    return (
        <div className="w-full z-10 relative md:w-6/12 bg-[#F3F5FA] rounded-2xl px-4 h-full p-6">
            <AnimatePresence mode="wait">
                {!showSuccess ? (
                    <motion.form
                        key="form"
                        onSubmit={handleSubmit}
                        className="space-y-4"
                        variants={formVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                    >
                        {/* Name and Mobile */}
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="w-full">
                                <input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    type="text"
                                    placeholder="Name"
                                    className={`w-full px-5 h-14 rounded-full bg-white outline-none text-base border-[0.5px] border-[#1111111A] font-normal ${errors.name ? "border border-red-500" : ""}`}
                                />
                                {errors.name && (
                                    <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                                )}
                            </div>

                            <div className="w-full">
                                <input
                                    name="mobile"
                                    value={formData.mobile}
                                    onChange={handleChange}
                                    type="text"
                                    placeholder="Mobile no."
                                    className={`w-full px-5 h-14 border-[0.5px] border-[#1111111A] py-4 rounded-full bg-white outline-none text-base font-normal text-[#01030A] ${errors.mobile ? "border border-red-500" : ""}`}
                                />
                                {errors.mobile && (
                                    <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
                                )}
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <input
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                type="email"
                                placeholder="Email"
                                className={`w-full px-5 h-14 rounded-full bg-white outline-none text-base font-normal text-[#01030A] border-[0.5px] border-[#1111111A] ${errors.email ? "border border-red-500" : ""}`}
                            />
                            {errors.email && (
                                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                            )}
                        </div>

                        {/* Message */}
                        <div>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Write your message..."
                                className={`w-full px-4 py-4 rounded-2xl bg-white outline-none text-base font-normal text-[#01030A] border-[0.5px] border-[#1111111A] resize-none min-h-[116px] ${errors.message ? "border border-red-500" : ""}`}
                            ></textarea>
                            {errors.message && (
                                <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <motion.button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full py-3 md:py-4 font-bold text-base rounded-[500px] text-white button transition duration-200 ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""}`}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {isSubmitting ? "Submitting..." : "Submit"}
                        </motion.button>
                    </motion.form>
                ) : (
                    <motion.div
                        key="success"
                        className="flex flex-col items-center justify-center h-full text-center"
                        variants={successVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.h2
                            className="text-2xl md:text-3xl font-bold text-black mb-4"
                            initial={{ y: 10 }}
                            animate={{ y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            Thank You!
                        </motion.h2>
                        <motion.p
                            className="text-gray-600 mb-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                        >
                            We've received your message and will get back to you soon.
                            <img
                                src="/images/thank you.png"
                                alt="Thank You"
                                className="mx-auto w-[200px] h-[200px]"
                            />
                        </motion.p>
                        <motion.button
                            onClick={() => setShowSuccess(false)}
                            className="button text-white rounded-full px-6 py-3"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            Send Another Message
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ContactUsForm;