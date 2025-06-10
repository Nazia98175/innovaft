import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import ChooseBox from "./ChooseBox";

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUs() {
  const items = [
    {
      title: "Specialized Expertise",
      desc: "Our team is highly skilled in advanced programming languages, modern frameworks, and robust database systems.",
    },
    {
      title: "Full Stack Development",
      desc: "We build complete solutions — managing both frontend and backend — for seamless performance and a unified user experience.",
    },
    {
      title: "Committed Manager",
      desc: "Every project gets a dedicated manager who collaborates with you and guides progress from planning to launch.",
    },
    {
      title: "Efficient Execution",
      desc: "Enhance user engagement & increase conversions with an exceptional UI/UX design.",
    },
    {
      title: "Effective Communication",
      desc: "Our consultants combine technical expertise with excellent communication, ensuring a smooth and productive collaboration.",
    },
    {
      title: "Trusted Support",
      desc: "From edits to new features — we're always here to help keep your website updated and evolving.",
    },
  ];

  useEffect(() => {
    gsap.fromTo(
      ".choose-box",
      {
        opacity: 0,
        y: 50,
      },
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
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-4 sm:px-6 md:px-12 py-16 w-full overflow-x-hidden">
      <div className="max-w-[1150px] w-full flex flex-col mx-auto relative">
        <div className="mx-auto text-center max-w-[770px]">
          <span className="font-medium text-[18px] "> Why Choose Us</span>
          <h2 className="font-semibold text-[48px]">
            Our success begins with yours
          </h2>
          <p className="text-[#B2B2B2] font-normal text-base max-w-xl mx-auto">
            Expert IT solutions to elevate your business and digital presence.We
            measure our success by your growth, delivering innovative solutions
            that support your goals, vision, and long-term digital impact.
          </p>
        </div>

        {/* Glowing backgrounds */}
        {/* <div className="bg-[#3552E7] pointer-events-none absolute top-0 left-0 w-[400px] aspect-square blur-[280px]" /> */}
        {/* <div className="bg-[#3552E7] pointer-events-none absolute bottom-0 right-0 w-[100px] aspect-square blur-[100px]" /> */}

        {/* Cards */}
        <div className="grid relative gap-3 w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-16">
          {items.map((item, index) => (
            <ChooseBox key={index} title={item.title} desc={item.desc} />
          ))}
        </div>
      </div>
    </section>
  );
}
