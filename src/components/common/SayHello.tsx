import React from "react";
import {
  FacebookFooterIcon,
  InstaFooterIcon,
  TwitterFooterIcon,
  LinkedInFooterIcon,
} from "./Icons";
const boxicons = [
  {
    icon: <InstaFooterIcon />,
    text: "@innovaft.com",
    href: "#",
  },
  {
    icon: <LinkedInFooterIcon />,
    text: "@innovaft.com",
    href: "#",
  },
  {
    icon: <FacebookFooterIcon />,
    text: "@innovaft.com",
    href: "#",
  },
  {
    icon: <TwitterFooterIcon />,
    text: "@innovaft.com",
    href: "#",
  },
];

import Link from "next/link";
const SayHello = () => {
  return (
    <>
      <div>
        <p className="text-white font-quickSand font-semibold text-[20px] mb-4">
          Say Hello!
        </p>
        <div className="lg:space-y-4 flex flex-wrap gap-4 lg:block">
          {boxicons.map((item, index) => (
            <Link key={index} href={item.href} className="footer-box-links p-2">
              {item.icon}
              <span className="hidden lg:block">{item.text}</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default SayHello;
