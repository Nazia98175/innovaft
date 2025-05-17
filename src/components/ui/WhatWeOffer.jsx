
import React from 'react'
import { WeOffer } from "@/components/Helper/TechCardData";
import { UIIcon } from '../common/Icons';

const WhatWeOffer = () => {
    return (
        <section style={{
            backgroundImage: `url("/images/section bg.png")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
        }}
            className="h-screen w-full">
            <div className="w-full text-white px-4 py-20 bg-[url('/images/section-bg.png')] bg-cover bg-no-repeat bg-center">
                <div className="max-w-6xl mx-auto ">
                    <div className='mx-auto text-center max-w-[342px]'>
                        <span className="font-medium text-[18px] ">
                            Our Service
                        </span>
                        <h2 className='font-semibold text-[48px]'>What we offer</h2>
                        <p className='text-[#B2B2B2] font-normal text-base'>
                            Expert IT solutions to elevate your business and digital presence.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                        {WeOffer.map((offer, idx) => (
                            <div
                                key={idx}
                                className="bg-[#1a1a1a] rounded-2xl p-6 relative border border-[#2c2c2c] backdrop-blur-sm"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className="text-white bg-[white] p-2 rounded-full">
                                        <UIIcon />
                                    </div>
                                    <button className="flex items-center gap-1 text-gray-400 text-sm hover:text-white">
                                        Save
                                    </button>
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{offer.title}</h3>
                                <p className="text-gray-400 text-sm">{offer.description}</p>
                                <p className="text-gray-200 text-sm font-semibold mt-4">
                                    {offer.tools.join(", ")}
                                </p>
                                <a
                                    href="#"
                                    className="text-sm font-semibold text-blue-400 mt-3 inline-block hover:underline"
                                >
                                    Know More →
                                </a>
                            </div>
                        ))}
                    </div>

                    <button className="mt-12 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium text-sm transition">
                        Join Now →
                    </button>
                </div>
            </div>
        </section>
    )
}

export default WhatWeOffer
