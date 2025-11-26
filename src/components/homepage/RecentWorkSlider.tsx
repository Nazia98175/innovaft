"use client";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { ArrowRightIcon } from "../common/Icons";

export default function RecentWorkSlider() {
  const slides = [
    {
      title: "Swiigg Meets",
      desc: "Lorem ipsum dolor sit amet and lorem consectetur Libero hendrerit.",
      img: "/images/new-home/recent-work-1.webp",
      subtitle: "Streaming Platform",
    },
    {
      title: "Blockchain AI",
      desc: "Lorem ipsum dolor sit amet and lorem consectetur Libero hendrerit.",
      img: "/images/new-home/recent-work-2.webp",
      subtitle: " Web Development",
    },
    {
      title: "E-Sports",
      desc: "Lorem ipsum dolor sit amet and lorem consectetur Libero hendrerit.",
      img: "/images/new-home/recent-work-3.webp",
      subtitle: " Web Development",
    },
    {
      title: "Swiigg Meets",
      desc: "Lorem ipsum dolor sit amet and lorem consectetur Libero hendrerit.",
      img: "/images/new-home/recent-work-1.webp",
      subtitle: "Streaming Platform",
    },
    {
      title: "Blockchain AI",
      desc: "Lorem ipsum dolor sit amet and lorem consectetur Libero hendrerit.",
      img: "/images/new-home/recent-work-2.webp",
      subtitle: " Web Development",
    },
    {
      title: "E-Sports",
      desc: "Lorem ipsum dolor sit amet and lorem consectetur Libero hendrerit.",
      img: "/images/new-home/recent-work-3.webp",
      subtitle: " Web Development",
    },
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-16">
      <h2 className="section-heading text-mattBlack text-center">
        Recent Work <span className="gredient-text-1">We're Proud Of</span>
      </h2>
      <p className="text-center text-[#595959] mt-2 max-w-[656px] mx-auto text-sm md:text-base">
        Real products. Real clients. Real impact. We build custom websites,
        dashboards, e-commerce stores, SaaS platforms, and more.
      </p>

      {/* Swiper Slider */}
      <div className="mt-12 recent-work-swiper">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          spaceBetween={24}
          slidesPerView={1.1}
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
          {slides.map((slide, i) => (
            <SwiperSlide key={i} className="py-5">
              <div className="recent-work-card p-4 rounded-[20px] max-w-[400px]">
                <div className="relative w-full rounded-xl h-auto overflow-hidden shadow-[0_4px_16px_0_rgba(0,0,0,0.32)]">
                  <Image
                    src={slide.img}
                    alt={slide.title}
                    width={432}
                    height={230}
                    className="object-cover rounded-xl"
                  />
                  <div className="absolute py-3 px-4 bg-[linear-gradient(180deg,_rgba(255,255,255,0.00)_14.52%,_rgba(255,255,255,0.24)_100%)] backdrop-blur-md bottom-0 left-0 w-full h-fit">
                    <div className="flex text-white justify-between items-center">
                      <div>
                        <h4 className="text-xs  font-poppins">{slide.title}</h4>
                        <h5 className="text-[8px] mt-0.5 text-white/70 font-poppins font-medium capitalize tracking-wide">
                          {slide.subtitle}
                        </h5>
                      </div>
                      <button className="px-10 py-2 bg-white/25 rounded-full backdrop-blur-xs text-[10px] font-poppins font-semibold">
                        Explore More
                      </button>
                    </div>
                  </div>
                </div>
                <h3 className="mt-4 text-2xl font-quickSand font-bold text-mattBlack">
                  {slide.title}
                </h3>
                <p className="text-mattBlack/70 font-poppins mt-2">
                  {slide.desc}
                </p>

                <button className="flex items-center gap-2 hover:text-primary duration-300 text-mattBlack font-semibold font-poppins mt-4 cursor-pointer">
                  Visit Now
                  <ArrowRightIcon />
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
