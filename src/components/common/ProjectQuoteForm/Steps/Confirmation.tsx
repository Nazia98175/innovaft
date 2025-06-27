import React from 'react'
import Image from 'next/image'

interface ConfirmationProps {
    handleGoToHome: () => void
}

const Confirmation = ({ handleGoToHome }: ConfirmationProps) => {
    return (
        <div className="mt-8 md:mt-10 text-center">
            <div className="flex items-center justify-center mb-6 relative">
                <Image
                    src="/images/quote request.png"
                    alt="Description"
                    width={157}
                    height={143}
                />
                <div className="absolute -z-10 inset-0 flex items-center justify-center opacity-20">
                    <div className="w-16 h-16 bg-[#4A3AFF]/10 rounded-full" />
                </div>
            </div>

            <h3 className="text-xl md:text-2xl font-semibold max-w-md mx-auto text-[#170F49]">
                Thank you.
            </h3>

            <p className="mt-3 text-[#6F6C90] text-[15px] md:text-lg mx-auto leading-7">
                🎉 Your request was submitted successfully — our team is on it and will get back to you with a detailed quote soon!
            </p>

            <button
                type="button"
                onClick={handleGoToHome}
                className="button text-white h-14 w-[189px] mt-5 mx-auto"
            >
                <p className="">Go to Home</p>
            </button>
        </div>
    )
}

export default Confirmation