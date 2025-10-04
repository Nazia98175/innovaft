'use client'

import { useState } from 'react'
import { CrossIcon } from './Icons'

interface WhatsAppWidgetProps {
  phoneNumber: string // Format: 919876543210 (country code + number, no +)
  message?: string
  position?: 'left' | 'right'
  title?: string
  subtitle?: string
  greetingMessage?: string
}

export default function WhatsAppWidget({
  phoneNumber,
  message = 'Hi! I would like to know more about Innovaft courses.',
  position = 'right',
  title = 'Innovaft Support',
  subtitle = 'Typically replies instantly',
  greetingMessage = '👋 Hi there! Looking to start your tech journey? Ask us anything!',
}: WhatsAppWidgetProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
  }

  const positionClass = position === 'left' ? 'left-6' : 'right-6'

  return (
    <>
      {/* Floating WhatsApp Button */}
      <div className={`fixed bottom-6 ${positionClass} z-50`}>
        {isOpen && (
          <div className="mb-4 bg-white rounded-lg shadow-2xl w-80 animate-slide-up">
            <div className="bg-gradient-to-r from-[#25D366] to-[#128C7E] p-4 rounded-t-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  <svg viewBox="0 0 32 32" className="w-8 h-8" fill="#25D366">
                    <path d="M16 0c-8.837 0-16 7.163-16 16 0 2.825 0.737 5.607 2.137 8.048l-2.137 7.952 8.138-2.125c2.322 1.288 4.956 1.968 7.862 1.968 8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 29.333c-2.547 0-5.041-0.725-7.194-2.091l-0.519-0.319-5.381 1.406 1.438-5.344-0.35-0.538c-1.494-2.319-2.288-5.006-2.288-7.781 0-7.732 6.268-14 14-14s14 6.268 14 14-6.268 14-14 14z"></path>
                    <path d="M23.988 19.525c-0.413-0.206-2.444-1.206-2.825-1.344-0.381-0.137-0.656-0.206-0.931 0.206s-1.069 1.344-1.313 1.625c-0.244 0.275-0.488 0.313-0.9 0.106-0.413-0.206-1.738-0.638-3.306-2.038-1.219-1.088-2.044-2.431-2.281-2.844-0.238-0.412-0.025-0.637 0.181-0.844 0.188-0.188 0.413-0.488 0.619-0.731 0.206-0.244 0.275-0.413 0.413-0.688s0.069-0.519-0.031-0.731c-0.1-0.206-0.931-2.238-1.275-3.063-0.331-0.8-0.669-0.688-0.931-0.706-0.244-0.012-0.519-0.019-0.794-0.019s-0.731 0.1-1.113 0.519c-0.381 0.413-1.456 1.425-1.456 3.469s1.494 4.025 1.7 4.3c0.206 0.275 2.9 4.431 7.019 6.213 0.981 0.425 1.75 0.681 2.35 0.869 0.994 0.319 1.9 0.275 2.619 0.169 0.8-0.119 2.444-1 2.788-1.969s0.344-1.794 0.244-1.969c-0.106-0.175-0.381-0.275-0.794-0.488z"></path>
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-semibold">{title}</h3>
                  <p className="text-white text-xs opacity-90">{subtitle}</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 rounded-full p-2 transition-colors cursor-pointer"
              >
                <CrossIcon color="#ffffff" />
              </button>
            </div>
            <div className="p-4">
              <div className="bg-gray-100 rounded-lg p-3 mb-4">
                <p className="text-sm text-gray-700">{greetingMessage}</p>
              </div>
              <button
                onClick={handleWhatsAppClick}
                className="cursor-pointer w-full bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white font-semibold py-3 px-4 rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
              >
                <svg
                  viewBox="0 0 32 32"
                  className="w-5 h-5"
                  fill="currentColor"
                >
                  <path d="M16 0c-8.837 0-16 7.163-16 16 0 2.825 0.737 5.607 2.137 8.048l-2.137 7.952 8.138-2.125c2.322 1.288 4.956 1.968 7.862 1.968 8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 29.333c-2.547 0-5.041-0.725-7.194-2.091l-0.519-0.319-5.381 1.406 1.438-5.344-0.35-0.538c-1.494-2.319-2.288-5.006-2.288-7.781 0-7.732 6.268-14 14-14s14 6.268 14 14-6.268 14-14 14z"></path>
                  <path d="M23.988 19.525c-0.413-0.206-2.444-1.206-2.825-1.344-0.381-0.137-0.656-0.206-0.931 0.206s-1.069 1.344-1.313 1.625c-0.244 0.275-0.488 0.313-0.9 0.106-0.413-0.206-1.738-0.638-3.306-2.038-1.219-1.088-2.044-2.431-2.281-2.844-0.238-0.412-0.025-0.637 0.181-0.844 0.188-0.188 0.413-0.488 0.619-0.731 0.206-0.244 0.275-0.413 0.413-0.688s0.069-0.519-0.031-0.731c-0.1-0.206-0.931-2.238-1.275-3.063-0.331-0.8-0.669-0.688-0.931-0.706-0.244-0.012-0.519-0.019-0.794-0.019s-0.731 0.1-1.113 0.519c-0.381 0.413-1.456 1.425-1.456 3.469s1.494 4.025 1.7 4.3c0.206 0.275 2.9 4.431 7.019 6.213 0.981 0.425 1.75 0.681 2.35 0.869 0.994 0.319 1.9 0.275 2.619 0.169 0.8-0.119 2.444-1 2.788-1.969s0.344-1.794 0.244-1.969c-0.106-0.175-0.381-0.275-0.794-0.488z"></path>
                </svg>
                Start Chat
              </button>
            </div>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="cursor-pointer bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white rounded-full p-4 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 animate-bounce-slow"
          aria-label="Open WhatsApp Chat"
        >
          <svg viewBox="0 0 32 32" className="w-8 h-8" fill="currentColor">
            <path d="M16 0c-8.837 0-16 7.163-16 16 0 2.825 0.737 5.607 2.137 8.048l-2.137 7.952 8.138-2.125c2.322 1.288 4.956 1.968 7.862 1.968 8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 29.333c-2.547 0-5.041-0.725-7.194-2.091l-0.519-0.319-5.381 1.406 1.438-5.344-0.35-0.538c-1.494-2.319-2.288-5.006-2.288-7.781 0-7.732 6.268-14 14-14s14 6.268 14 14-6.268 14-14 14z"></path>
            <path d="M23.988 19.525c-0.413-0.206-2.444-1.206-2.825-1.344-0.381-0.137-0.656-0.206-0.931 0.206s-1.069 1.344-1.313 1.625c-0.244 0.275-0.488 0.313-0.9 0.106-0.413-0.206-1.738-0.638-3.306-2.038-1.219-1.088-2.044-2.431-2.281-2.844-0.238-0.412-0.025-0.637 0.181-0.844 0.188-0.188 0.413-0.488 0.619-0.731 0.206-0.244 0.275-0.413 0.413-0.688s0.069-0.519-0.031-0.731c-0.1-0.206-0.931-2.238-1.275-3.063-0.331-0.8-0.669-0.688-0.931-0.706-0.244-0.012-0.519-0.019-0.794-0.019s-0.731 0.1-1.113 0.519c-0.381 0.413-1.456 1.425-1.456 3.469s1.494 4.025 1.7 4.3c0.206 0.275 2.9 4.431 7.019 6.213 0.981 0.425 1.75 0.681 2.35 0.869 0.994 0.319 1.9 0.275 2.619 0.169 0.8-0.119 2.444-1 2.788-1.969s0.344-1.794 0.244-1.969c-0.106-0.175-0.381-0.275-0.794-0.488z"></path>
          </svg>
        </button>
      </div>

      <style jsx>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s infinite;
        }
      `}</style>
    </>
  )
}
