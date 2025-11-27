import React from "react";

const WantToBuild = () => {
  return (
    <section className="bg-[url('/images/new-home/want-to-build-website-bg.webp')] bg-cover bg-center h-screen py-[143px]">
      <h2 className="section-heading text-center max-w-[616px] mx-auto">
        Want to <span className="gredient-text-1">Build Websites</span> Like
        These?
      </h2>
      <p className="paragraph-text mt-4 text-mattBlack/70 text-center max-w-[434px] mx-auto">
        Join our live training program and become a designer or developer in
        just 6 months.
      </p>
      <div className="max-w-[1233px] w-full mx-auto">
        <img src="/images/new-home/build-website.webp" alt="" />
      </div>
    </section>
  );
};

export default WantToBuild;
