"use client";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { recentWorkSlider } from "./Helper";
import RecentWorkCard from "./RecentWorkCard";
import { StarIcon } from "../common/Icons";

export default function RecentWorkSlider() {
  return (
    <section id="recent-work" className="relative">
      {/* Decarative Icons  */}
      <div className="w-fit absolute right-[2%] top-[7%]">
        <StarIcon />
      </div>
      <div className="absolute bg-[linear-gradient(180deg,_#3A5AFF_0%,_#233699_100%)] top-4 rotate-[-28deg] max-w-[245px] w-full h-auto aspect-square right-0 rounded-full blur-[200px] opacity-80 pointer-events-none"></div>
      <div className="custom-container pt-28 pb-32 md:pt-[140px] md:pb-[150px]">
        <h2 className="section-heading text-mattBlack text-center">
          Recent Work <span className="gredient-text-1">We're Proud Of</span>
        </h2>
        <p className="text-center text-mattBlack/70 mt-4 max-w-[656px] mx-auto paragraph-text">
          Real products. Real clients. Real impact. We build custom websites,
          dashboards, e-commerce stores, SaaS platforms, and more.
        </p>

        {/* Swiper Slider */}
        <div className="mt-8 recent-work-swiper">
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1.5 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            className="!px-4"
          >
            {recentWorkSlider.map((slide, i) => (
              <SwiperSlide key={i} className="py-5">
                <RecentWorkCard slide={slide} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
