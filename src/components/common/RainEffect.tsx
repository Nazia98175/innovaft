import React, { useEffect, useRef } from "react";

interface RainEffectProps {
  className?: string;
  lineCount?: number;
  displayText?: string;
  beamColorClass?: string;
}

const RainEffect: React.FC<RainEffectProps> = ({
  className = "",
  lineCount = 20,
  displayText,
  beamColorClass = "cyan-400",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [responsiveCount, setResponsiveCount] = React.useState(lineCount);

  const dynamicStyles = `
    .fall-beam-line {
      position: absolute;
      width: 1px;
      /* Background for the line itself (dim white) */
      height: 100%; /* Cover the full height of the container */
      z-index: 10;
    }

    .fall-beam-line::after {
      content: "";
      position: absolute;
      opacity: 0.4;
      filter:blur(0.6px);
      left: 0;
      width: 100%;
      height: 200px;
      /* Dynamic beam glow color gradient */
      background: linear-gradient(180deg, rgba(2, 3, 28, 0) 0%, rgba(2, 3, 28, 0) 35.4%, #3A5AFF 84.4%, #3A5AFF 100%);
      animation: fall var(--ani-duration) var(--ani-delay) linear infinite;
    }

    @keyframes fall {
      0% { top: -100px; }
      100% { top: 100%; }
    }
    `;

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    container
      .querySelectorAll(".fall-beam-line")
      .forEach((line) => line.remove());

    for (let i = 1; i <= lineCount; i++) {
      const line = document.createElement("div");
      line.classList.add("fall-beam-line");

      const leftPosition = `${i * (100 / lineCount) + Math.random() * 5 - 5}%`;
      const duration = 8 + Math.random() * 10 + "s";
      const delay = -Math.random() * 10 + "s";

      line.style.setProperty("left", leftPosition);
      line.style.setProperty("--ani-duration", duration);
      line.style.setProperty("--ani-delay", delay);

      container.appendChild(line);
    }
    return () => {
      container
        .querySelectorAll(".fall-beam-line")
        .forEach((line) => line.remove());
    };
  }, [lineCount, beamColorClass]);

  return (
    <>
      <style>{dynamicStyles}</style>
      <div
        ref={containerRef}
        className={`absolute inset-0 z-0 overflow-hidden bg-transparent ${className}`}
      >
        {displayText && (
          <h1 className="relative z-20 grid place-content-center h-full font-sans text-4xl sm:text-5xl lg:text-7xl font-bold text-white p-4 text-center">
            {displayText}
            <div
              className="absolute inset-0 z-30 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to_bottom,_rgba(0,_0,_0,_0)_0%,_rgba(0,_0,_0,_0.95)_100%)",
              }}
            />
          </h1>
        )}
      </div>
    </>
  );
};

export default RainEffect;
