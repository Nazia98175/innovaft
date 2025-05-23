import React from "react";

export default function GlowingButton() {
    return (
        <div className="relative inline-block px-1 py-1">
            {/* Animated border wrapper */}
            <div className="relative z-10 px-6 py-2 bg-black text-white font-medium text-[18px] leadinh-[100%] rounded-md ">
                Why Choose Us
            </div>

            {/* Moving line */}
            <span className="absolute inset-0 rounded-md pointer-events-none border border-transparent animated-border"></span>
        </div>
    );
}
