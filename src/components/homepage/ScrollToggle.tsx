"use client";
import { useState } from "react";

export default function ScrollToggle() {
  const [active, setActive] = useState(false);

  const handleClick = () => {
    setActive(!active);

    // Scroll to next section
    const nextSection = document.getElementById("recent-work");
    nextSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      onClick={handleClick}
      className="w-[22px] h-11 rounded-full border border-primary p-0.5 cursor-pointer mx-auto transition-all duration-300"
    >
      {/* Toggle Ball */}
      <div
        className={`
          w-4 h-4 rounded-full bg-[linear-gradient(180deg,_#3A5AFF_0%,_#233699_100%)]
          transition-all duration-500
          ${active ? "translate-y-5" : "translate-y-0"}
        `}
      />
    </div>
  );
}
