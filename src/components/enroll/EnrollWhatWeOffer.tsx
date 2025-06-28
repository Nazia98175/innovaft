// "use client";
// import gsap from "gsap";
// import Link from "next/link";
// import React, { useEffect, useRef, useState } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay } from "swiper/modules";
// import "swiper/css";
// import { EnrollWeOffer } from "../common/Helper";
// import CommonButton from "../common/CommonButton";
// import { CssIcon, HtmlIcon, NextIcon, TsIcon } from "../common/AppIcons";

// // Map tool names to icons
// const toolIconMap: Record<string, React.ReactNode> = {
//   HTML: <HtmlIcon />,
//   CSS: <CssIcon />,
//   "Next.js": <NextIcon />,
//   TypeScript: <TsIcon />,
// };

// const ToolCarousel = ({ tools }: { tools: string[] }) => {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const animationRef = useRef<gsap.core.Tween | null>(null);
//   const requestRef = useRef<number | null>(null);
//   const [items, setItems] = useState<HTMLElement[]>([]);
//   const [clones, setClones] = useState<HTMLElement[]>([]);
//   const speed = 50; // pixels per second - adjust this for speed control

//   // Initialize items and clones
//   useEffect(() => {
//     if (!containerRef.current) return;

//     const container = containerRef.current;
//     const originalItems = Array.from(container.children) as HTMLElement[];
//     if (originalItems.length === 0) return;

//     setItems(originalItems);

//     // Create clones
//     const newClones = originalItems.map(item => {
//       const clone = item.cloneNode(true) as HTMLElement;
//       container.appendChild(clone);
//       return clone;
//     });
//     setClones(newClones);

//     return () => {
//       newClones.forEach(clone => container.removeChild(clone));
//     };
//   }, [tools]);

//   // Animation loop
//   useEffect(() => {
//     if (!containerRef.current || items.length === 0) return;

//     let progress = 0;
//     const container = containerRef.current;
//     const containerWidth = container.scrollWidth / 2; // Since we duplicated items
//     const duration = containerWidth / speed; // Time to travel container width at given speed

//     const animate = () => {
//       progress += (1 / (duration * 60)); // 60fps

//       if (progress >= 1) {
//         progress = 0;
//         // Reset position to avoid cumulative positioning errors
//         gsap.set(container, { x: 0 });
//       } else {
//         gsap.set(container, { x: -progress * containerWidth });
//       }

//       requestRef.current = requestAnimationFrame(animate);
//     };

//     requestRef.current = requestAnimationFrame(animate);

//     return () => {
//       if (requestRef.current) {
//         cancelAnimationFrame(requestRef.current);
//       }
//     };
//   }, [items, speed]);

//   return (
//     <div className="relative overflow-hidden py-2">
//       <div ref={containerRef} className="flex items-center gap-6 w-max">
//         {tools.map((tool, index) => (
//           <div
//             key={index}
//             className="tool-item flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full"
//           >
//             <span className="text-xl">
//               {toolIconMap[tool] || (
//                 <span className="w-7 h-7 flex items-center justify-center bg-white/10 rounded-full text-white font-bold">
//                   {tool[0]}
//                 </span>
//               )}
//             </span>
//             <span className="text-white text-xs md:text-sm">{tool}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// const EnrollWhatWeOffer: React.FC = () => {
//   const cardsRef = useRef<Array<HTMLDivElement | null>>([]);
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 768);
//     };

//     // Initial check
//     checkMobile();

//     // Debounced resize handler
//     let resizeTimer: NodeJS.Timeout;
//     const handleResize = () => {
//       clearTimeout(resizeTimer);
//       resizeTimer = setTimeout(checkMobile, 200);
//     };

//     window.addEventListener("resize", handleResize);
//     return () => {
//       window.removeEventListener("resize", handleResize);
//       clearTimeout(resizeTimer);
//     };
//   }, []);

//   const handleMouseEnter = (index: number) => {
//     const card = cardsRef.current[index];
//     if (!card) return;

//     // Kill any existing animations
//     gsap.killTweensOf(card);

//     gsap.to(card, {
//       scale: 1.02,
//       y: -5,
//       boxShadow: "0px 8px 24px rgba(255,255,255,0.2)",
//       duration: 0.3,
//       ease: "power2.out"
//     });
//   };

//   const handleMouseLeave = (index: number) => {
//     const card = cardsRef.current[index];
//     if (!card) return;

//     // Kill any existing animations
//     gsap.killTweensOf(card);

//     gsap.to(card, {
//       scale: 1,
//       y: 0,
//       boxShadow: "0px 1px 2px rgba(255, 255, 255, 0.05), inset 0px 1px 1px rgba(255, 255, 255, 0.1)",
//       duration: 0.3,
//       ease: "power2.out"
//     });
//   };

//   const renderCard = (offer: any, idx: number) => {
//     const Icon = offer.icon as React.ElementType;
//     return (
//       <div
//         key={idx}
//         ref={(el) => {
//           cardsRef.current[idx] = el;
//         }}
//         onMouseEnter={() => handleMouseEnter(idx)}
//         onMouseLeave={() => handleMouseLeave(idx)}
//         className="flex flex-col justify-between h-full min-h-[350px] p-6 rounded-xl cursor-pointer backdrop-blur-md border border-white/10 transition-all duration-300 will-change-transform"
//         style={{
//           background:
//             "radial-gradient(circle at top right, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.02))",
//           boxShadow:
//             "0px 1px 2px rgba(255, 255, 255, 0.05), inset 0px 1px 1px rgba(255, 255, 255, 0.1)",
//         }}
//       >
//         <div>
//           <div className="flex items-start justify-between mb-6">
//             <div className="bg-white p-2 rounded-full">
//               <Icon />
//             </div>
//             <div
//               className="px-4 py-2 rounded-[16px] border border-white/20 flex items-center gap-2 backdrop-blur-sm"
//             >
//               <span className="text-[#B2B2B2] text-xs md:text-sm font-normal">
//                 Duration: {offer.duration}
//               </span>
//             </div>
//           </div>
//           <h3 className="text-white text-lg md:text-xl font-semibold mb-3">
//             {offer.title}
//           </h3>
//           <p className="text-[#B2B2B2] text-sm md:text-base mb-6 leading-relaxed">
//             {offer.description}
//           </p>
//           <div className="mb-6">
//             <ToolCarousel tools={offer.tools} />
//           </div>
//         </div>
//         <div>
//           <Link className="inline-block px-6 py-2 rounded-full border border-white text-white font-semibold text-sm md:text-base hover:bg-white/10 transition-colors duration-300" href="/book-a-free-demo">
          
//               Book Now
            
//           </Link>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <section id="services" className="w-full font-poppins">
//       <section className="w-full text-white px-4 py-12 md:py-20 bg-[url('/images/section-bg.png')] bg-cover bg-no-repeat bg-center">
//         <div className="w-full text-white px-0 md:px-4">
//           <div className="max-w-6xl mx-auto">
//             <div className="mx-auto text-center max-w-[400px] mb-12">
//               <div className="inline-block p-[1px] rounded-[4px] bg-gradient-to-r from-[#181819] to-white/90 mb-4">
//                 <span className="block px-3 py-2 text-sm md:text-base font-medium bg-[#181819] rounded-[4px]">
//                   Our Course
//                 </span>
//               </div>
//               <h2 className="text-2xl md:text-4xl font-bold mb-4">What we offer</h2>
//               <p className="text-[#B2B2B2] font-normal text-sm md:text-base">
//                 Industry-ready IT training programs to boost your career and skills.
//               </p>
//             </div>

//             {isMobile ? (
//               <Swiper
//                 spaceBetween={24}
//                 centeredSlides={true}
//                 slidesPerView={1.1}
//                 loop={true}
//                 autoplay={{
//                   delay: 3000,
//                   disableOnInteraction: false,
//                   pauseOnMouseEnter: true
//                 }}
//                 speed={800}
//                 className="pb-10"
//                 modules={[Autoplay]}
//                 breakpoints={{
//                   480: {
//                     slidesPerView: 1.3
//                   }
//                 }}
//               >
//                 {EnrollWeOffer.map((offer, idx) => (
//                   <SwiperSlide key={idx}>{renderCard(offer, idx)}</SwiperSlide>
//                 ))}
//               </Swiper>
//             ) : (
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 {EnrollWeOffer.map((offer, idx) => renderCard(offer, idx))}
//               </div>
//             )}

//             <div className="flex justify-center mt-10">
//               <a href="/pdf/brochure.pdf" download className="inline-block">
//                 <CommonButton
//                   text="Download Brochure"
//                   className="text-white border-white hover:bg-white/10"
//                   noShadow
//                 />
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>
//     </section>
//   );
// };

// export default EnrollWhatWeOffer;