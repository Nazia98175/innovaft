"use client";
import React from "react";
import { motion } from "framer-motion";


type RippleLoaderProps = {
  icon?: React.ReactNode;
  size?: number;
  duration?: number; // in seconds
  logoColor?: string;
};

const RippleLoader: React.FC<RippleLoaderProps> = ({
  icon,
  size = 300,
  duration = 2, // use number for easier calculations
}) => {
  const baseInset = 40;
  const rippleBoxes = Array.from({length: 4 }, (_, i) => ({
    inset: `${baseInset - i * 10}%`,
    zIndex:  - i,
    delay: i * 0.2,
    opacity: 1 - i * 0.2,
  }));

  return (
    <div className="relative" style={{ width: size, height: size }}>
      {rippleBoxes.map((box, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border-t backdrop-blur-[5px]"
          style={{
            inset: box.inset,
            zIndex: box.zIndex,
            borderColor: `rgba(100,100,100,${box.opacity})`,
            background:
              "linear-gradient(166.52deg, rgba(51, 133, 255, 0.2) 28.35%, rgba(0, 102, 255, 0) 91.57%)",
          }}
          animate={{
            scale: [1, 1.3, 1],
            boxShadow: [
              "rgba(0, 0, 0, 0.3) 0px 10px 10px 0px",
              "rgba(0, 0, 0, 0.3) 0px 30px 20px 0px",
              "rgba(0, 0, 0, 0.3) 0px 10px 10px 0px",
            ],
          }}
          transition={{
            repeat: Infinity,
            duration,
            delay: box.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="relative rounded-full overflow-hidden"
          style={{
            width: size * 0.40,
            height: size * 0.40,
          }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration, ease: "easeInOut" }}
        >
          {icon &&
            React.cloneElement(icon as React.ReactElement, {
              style: {
                width: "100%",
                height: "100%",
                objectFit: "contain",
                ...(icon as any).props?.style,
              },
            })}
        </motion.div>
      </div>
    </div>
  );
};

export default RippleLoader;
