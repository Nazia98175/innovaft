"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import ChooseBox from "./ChooseBox";
import { trustedSolutionsDataList } from "../common/Helper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUs() {
  useEffect(() => {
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
  }, []);

  return (
    <section
      className="min-h-screen bg-[url('/images/section-bg.png')] bg-cover bg-no-repeat bg-center text-white flex items-center justify-center px-4 sm:px-6 md:px-12 py-12 md:py-16 w-full overflow-x-hidden"
    >
      <div className="max-w-[1150px] w-full flex flex-col mx-auto relative">
        {/* Heading Section */}
        <div className="mx-auto text-center max-w-[770px]">
          <span className="font-medium text-lg text-white">Why Choose Us</span>
          <h2 className="heading-title mb-3 mt-2">Trusted Solutions</h2>
          <p className="text-[#B2B2B2] font-normal text-base max-w-xl mx-auto">
            Expert IT solutions to elevate your business and digital presence.
            We measure our success by your growth, delivering innovative
            solutions that support your goals, vision, and long-term digital
            impact.
          </p>
        </div>

        <div className="hidden xs:grid relative gap-3 w-full grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 mt-6 lg:mt-16">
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

        <div className="xs:hidden mt-6">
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
                <ChooseBox title={item.title} desc={item.desc} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
