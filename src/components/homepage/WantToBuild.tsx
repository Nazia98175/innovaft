import React from "react";

const WantToBuild = () => {
  return (
    <section className="want-build-bg pt-24 pb-40 sm:pb-48 md:pt-[143px] md:pb-[213px] px-4 relative">
      <img
        src="/images/new-home/logo-bg.webp"
        className="absolute left-0 top-9 max-w-[256px] w-full"
        alt="Decorative Icon"
      />
      <h2 className="section-heading text-center max-w-[616px] mx-auto">
        Want to <span className="gredient-text-1">Build Websites</span> Like
        These?
      </h2>
      <p className="paragraph-text mt-4 text-mattBlack/70 text-center max-w-[434px] mx-auto">
        Join our live training program and become a designer or developer in
        just 6 months.
      </p>
      <div className="max-w-[1233px] w-full mx-auto mt-5">
        <img
          src="/images/new-home/build-website.webp"
          alt="Want to Build Websites"
        />
      </div>
    </section>
  );
};

export default WantToBuild;
