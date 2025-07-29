"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useState } from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { trustedSolutionsDataList } from "../common/Helper";
import ChooseBox from "./ChooseBox";

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUs() {
  const [isMobile, setIsMobile] = useState(false);

  // Check screen width on mount and resize
  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkIsMobile(); // Initial check
    window.addEventListener("resize", checkIsMobile);
    return () => window.removeEventListener("resize", checkIsMobile);
  }, []);

  // Scroll animation for grid cards
  useEffect(() => {
    if (!isMobile) {
      gsap.fromTo(
        ".choose-box",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.2,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".choose-box",
            start: "top 80%",
          },
        }
      );
    }
  }, [isMobile]);

  return (
    <section className="min-h-screen bg-[url('/images/section-bg.png')] bg-cover bg-no-repeat bg-center text-white flex items-center justify-center px-4 sm:px-6 md:px-12 py-12 md:py-16 w-full overflow-x-hidden">
      <div className="max-w-[1150px] w-full flex flex-col mx-auto relative">
        {/* Heading */}
        <div className="mx-auto text-center max-w-[770px]">
          {/* <span className="font-medium text-lg text-white">Why Choose Us</span> */}
           <div className="inline-block p-[1px] rounded-xl bg-gradient-to-r from-[#181819] to-white/90 mb-4">
              <span className="block px-3 py-2 text-sm md:text-base font-medium bg-[#181819] rounded-xl">
              Why Choose Us
              </span>
            </div>
          <h2 className="heading-title mb-3 mt-2">Trusted Solutions</h2>
          <p className="text-[#B2B2B2] font-normal text-base max-w-xl mx-auto">
            Expert IT solutions to elevate your business and digital presence.
            We measure our success by your growth, delivering innovative
            solutions that support your goals, vision, and long-term digital
            impact.
          </p>
        </div>

        {/* Conditional Rendering: Grid (Desktop) or Swiper (Mobile) */}
        {!isMobile ? (
          <div className="grid gap-6 w-full grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 mt-6 lg:mt-16">
            {trustedSolutionsDataList.map((item, index) => (
              <ChooseBox
                className="choose-box"
                key={index}
                icon={item.icons}
                title={item.title}
                desc={item.desc}
              />
            ))}
          </div>
        ) : (
          <div className="mt-6">
            <Swiper
              spaceBetween={20}
              centeredSlides={true}
              slidesPerView={1.2}
              loop={true}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              speed={1200}
              modules={[Autoplay]}
              className="pb-10"
            >
              {trustedSolutionsDataList.map((item, index) => (
                <SwiperSlide key={index}>
                  <ChooseBox
                    icon={item.icons}
                    title={item.title}
                    desc={item.desc}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>
    </section>
  );
}
