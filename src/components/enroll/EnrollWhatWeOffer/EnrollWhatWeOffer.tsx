"use client";
import Link from "next/link";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { EnrollWeOffer } from "@/components/common/Helper";
import { ToolCarousel } from "./ToolCarousel";
import CommonButton from "@/components/common/CommonButton";
import { useEnrollWhatWeOffer } from "@/hooks/useEnrollWhatWeOffer";


export const EnrollWhatWeOffer: React.FC = () => {
    const {
        cardsRef,
        isMobile,
        handleMouseEnter,
        handleMouseLeave
    } = useEnrollWhatWeOffer();

    const renderCard = (offer: any, idx: number) => {
        const Icon = offer.icon as React.ElementType;
        return (
            <div
                key={idx}
                ref={(el) => { cardsRef.current[idx] = el; }}
                onMouseEnter={() => handleMouseEnter(idx)}
                onMouseLeave={() => handleMouseLeave(idx)}
                className="flex flex-col justify-between h-full min-h-[350px]  rounded-xl cursor-pointer backdrop-blur-md border border-white/10 transition-all duration-300 will-change-transform"
                style={{
                    background: "radial-gradient(circle at top right, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.02))",
                    boxShadow: "0px 1px 2px rgba(255, 255, 255, 0.05), inset 0px 1px 1px rgba(255, 255, 255, 0.1)",
                }}
            >
                <div className="md:px-6 px-3 md:pt-6 pt-3">
                    <div className="flex items-start justify-between mb-6 ">
                        <div className="bg-white p-2 rounded-full">
                            <Icon />
                        </div>
                        <div className="px-4 py-2 rounded-[16px] border border-white/20 flex items-center gap-2 backdrop-blur-sm">
                            <span className="text-[#B2B2B2] text-xs md:text-sm font-normal">
                                Duration: {offer.duration}
                            </span>
                        </div>
                    </div>
                    <h3 className="text-white text-lg md:text-xl font-semibold mb-3">
                        {offer.title}
                    </h3>
                    <p className="text-[#B2B2B2] text-sm md:text-base mb-6 leading-relaxed">
                        {offer.description}
                    </p>
                </div>
                <div className="mb-6">
                    <ToolCarousel tools={offer.tools} />
                </div>

                <div className=" md:px-6 px-3 md:pb-6 pb-3">
                    <Link className="inline-block px-6 py-2 rounded-full border border-white text-white font-semibold text-sm md:text-base hover:bg-white/10 transition-colors duration-300" href="/book-a-free-demo">
                        Book Now
                    </Link>
                </div>
            </div>
        );
    };

    return (
        <section id="services" className="w-full font-poppins">
            <section className="w-full text-white px-4 py-12 md:py-20 bg-[url('/images/section-bg.png')] bg-cover bg-no-repeat bg-center">
                <div className="w-full text-white px-0 md:px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="mx-auto text-center max-w-[400px] mb-12">
                            <div className="inline-block p-[1px] rounded-[4px] bg-gradient-to-r from-[#181819] to-white/90 mb-4">
                                <span className="block px-3 py-2 text-sm md:text-base font-medium bg-[#181819] rounded-[4px]">
                                    Our Courses
                                </span>
                            </div>
                            <h2 className="text-2xl md:text-4xl font-bold mb-4">What we offer</h2>
                            <p className="text-[#B2B2B2] font-normal text-sm md:text-base">
                                Industry-ready IT training programs to boost your career and skills.
                            </p>
                        </div>

                        {isMobile ? (
                            <Swiper
                                spaceBetween={24}
                                centeredSlides={true}
                                slidesPerView={1.1}
                                loop={true}
                                autoplay={{
                                    delay: 3000,
                                    disableOnInteraction: false,
                                    pauseOnMouseEnter: true
                                }}
                                speed={800}
                                className="pb-10"
                                modules={[Autoplay]}
                                breakpoints={{
                                    480: {
                                        slidesPerView: 1.3
                                    }
                                }}
                            >
                                {EnrollWeOffer.map((offer, idx) => (
                                    <SwiperSlide key={idx}>{renderCard(offer, idx)}</SwiperSlide>
                                ))}
                            </Swiper>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {EnrollWeOffer.map((offer, idx) => renderCard(offer, idx))}
                            </div>
                        )}

                        <div className="flex justify-center mt-10">
                            <a href="/pdf/brochure.pdf" download className="inline-block">
                                <CommonButton
                                    text="Download Brochure"
                                    className="text-white border-white hover:bg-white/10"
                                    noShadow
                                />
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </section>
    );
};

export default EnrollWhatWeOffer;