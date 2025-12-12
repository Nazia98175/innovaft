import Image from "next/image";
import CommonButton from "../common/CommonButton";
import { BlueLogoIcon } from "../common/Icons";
import ProfileCircle from "./ProfileCircle";
import ScrollToggle from "./ScrollToggle";

export default function Hero() {
  const images = [
    "/images/new-home/user-1.webp",
    "/images/new-home/user-2.webp",
    "/images/new-home/user-1.webp",
    "/images/new-home/user-2.webp",
    "/images/new-home/user-1.webp",
    "/images/new-home/user-2.webp",
  ];
  return (
    <section className="px-4">
      <div className="relative w-full bg-white overflow-hidden rounded-xl md:rounded-2xl lg:rounded-3xl border-2 border-[#D9E9FD] max-w-[1440px] mx-auto mt-3 hero-bg xl:rounded-4xl pb-6">
        {" "}
        <div className="absolute bg-[#3A5AFF]/80  aspect-square bottom-0 right-0 blur-[200px] w-[250px] pointer-events-none h-[250px]"></div>
        <div className="relative px-4 text-center pt-24  md:pt-28">
          <div className="mx-auto  bg-white h-16 w-16 xl:h-[90px] rounded-[20px] xl:w-[90px] drop-shadow-[9px_9px_24px_rgba(58,90,255,0.20)] flex justify-center items-center">
            <BlueLogoIcon />
          </div>

          <h1 className="main-heading mt-8">
            Learn. Build. Launch <br />
            <span className="gredient-text-1">with Innovaft</span>
          </h1>

          <p className="mt-3 xl:mt-4 max-w-[656px] w-full mx-auto paragraph-text">
            From creating standout websites to empowering future tech talent —
            Innovaft blends expertise, innovation, and mentorship to deliver
            real results.
          </p>

          {/* Trusted Clients Row */}
          <div className="flex items-center flex-wrap justify-center gap-2 mt-10">
            <div className="flex -space-x-2 justify-center items-center">
              {images.map((img, i) => (
                <ProfileCircle key={i} src={img} />
              ))}
            </div>
            <p className="text-mattBlack/70 font-poppins text-sm">
              230+ trusted clients
            </p>
          </div>

          {/* Call Button */}

          <CommonButton
            text="Request a Call"
            className="mx-auto my-3 md:my-4 font-semibold text-[12px] sm:text-[14px] md:text-base lg:text-lg px-4 py-2 sm:px-6 sm:py-3"
          />

          <p className="text-mattBlack/70 text-center text-sm font-poppins mt-4 pb-24 xl:pb-[123px]">
            No consultation fee. Talk to our experts today.
          </p>
        </div>
        {/* Floating Screens */}
        <div className="absolute -left-8 top-[65%] -translate-y-1/2 hidden xl:block">
          <Image
            src="/images/new-home/recent-work-2.webp"
            alt="left screen"
            width={300}
            height={220}
            className="rotate-[8deg] hero-img-border"
          />
        </div>
        <div className="absolute left-28 bottom-10 hidden xl:block">
          <Image
            src="/images/new-home/recent-work-1.webp"
            alt="left bottom screen"
            width={240}
            height={180}
            className="-rotate-[10deg] hero-img-border"
          />
        </div>
        <div className="absolute -right-4 z-10 top-1/2 hidden xl:block">
          <Image
            src="/images/new-home/recent-work-3.webp"
            alt="right screen"
            width={280}
            height={208}
            className="hero-img-border -rotate-[10deg]"
          />
        </div>
        <div className="absolute right-[10%] bottom-14 hidden xl:block">
          <Image
            src="/images/new-home/recent-work-4.webp"
            alt="right bottom screen"
            width={240}
            height={180}
            className="hero-img-border rotate-[10deg]"
          />
        </div>
        {/* Scroll Indicator */}
        <ScrollToggle />
      </div>
    </section>
  );
}
