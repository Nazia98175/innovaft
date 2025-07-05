import React from 'react'
import Image from 'next/image'

interface ConfirmationProps {
  handleGoToHome: () => void
}

const Confirmation = ({ handleGoToHome }: ConfirmationProps) => {
  return (
    <div className="mt-8 md:mt-10 text-center">
      <div className="flex items-center justify-center mb-6 relative">
        <svg
          width="159"
          height="144"
          viewBox="0 0 159 144"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            opacity="0.5"
            x="14.8691"
            width="51.5427"
            height="51.5427"
            rx="10"
            fill="#9E96FF"
          />
          <rect
            opacity="0.5"
            x="128.82"
            y="32.8711"
            width="29.3594"
            height="29.3594"
            rx="10"
            fill="#9E96FF"
          />
          <rect
            opacity="0.5"
            x="0.820312"
            y="74.8711"
            width="31.5329"
            height="31.5329"
            rx="8"
            fill="#DEDBFF"
          />
          <rect
            opacity="0.5"
            x="115.107"
            y="106.82"
            width="36.5935"
            height="36.5935"
            rx="8"
            fill="#DEDBFF"
          />
          <circle
            cx="84.2969"
            cy="78.375"
            r="60"
            fill="url(#paint0_linear_9674_16139)"
          />
          <g filter="url(#filter0_d_9674_16139)">
            <path
              d="M61.5801 81.6188L74.5606 94.5993L107.012 62.148"
              stroke="white"
              stroke-width="8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </g>
          <defs>
            <filter
              id="filter0_d_9674_16139"
              x="27.5801"
              y="32.148"
              width="113.432"
              height="100.451"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy="4" />
              <feGaussianBlur stdDeviation="15" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.290196 0 0 0 0 0.227451 0 0 0 0 1 0 0 0 0.3 0"
              />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_9674_16139"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect1_dropShadow_9674_16139"
                result="shape"
              />
            </filter>
            <linearGradient
              id="paint0_linear_9674_16139"
              x1="84.2969"
              y1="18.375"
              x2="84.2969"
              y2="138.375"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#3A5AFF" />
              <stop offset="1" stop-color="#233699" />
            </linearGradient>
          </defs>
        </svg>

        <div className="absolute -z-10 inset-0 flex items-center justify-center opacity-20">
          <div className="w-16 h-16 bg-[#4A3AFF]/10 rounded-full" />
        </div>
      </div>

      <h3 className="text-xl md:text-2xl font-semibold max-w-md mx-auto text-[#170F49]">
        Thank you.
      </h3>

      <p className="mt-3 text-[#6F6C90] text-[15px] md:text-lg mx-auto leading-7">
        🎉 Your request was submitted successfully — our team is on it and will
        get back to you with a detailed quote soon!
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
