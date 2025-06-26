import React from 'react'

interface ProgressIndicatorProps {
    steps: readonly string[]
    currentStep: string
}

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({ steps, currentStep }) => {
    const currentStepIndex = steps.indexOf(currentStep)

    return (
        <div className="flex items-center mb-6 overflow-x-auto justify-center">
            {steps.map((step, i) => (
                <React.Fragment key={step}>
                    <div
                        className={`h-[30px] w-[66px] sm:w-8 sm:h-8 flex items-center justify-center rounded-full text-sm font-medium ${currentStepIndex >= i
                                ? 'button text-white'
                                : 'bg-[#EFF0F6] text-[#6F6C90]'
                            }`}
                    >
                        {i + 1}
                    </div>
                    {i < steps.length - 1 && (
                        <div
                            className={`w-[60px] md:w-[98px] h-[6px] rounded-[40px] mx-2 ${currentStepIndex > i ? 'button' : 'bg-[#EFF0F6]'
                                }`}
                        ></div>
                    )}
                </React.Fragment>
            ))}
        </div>
    )
}

export default ProgressIndicator