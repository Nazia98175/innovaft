import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import {
  CrossWhiteIcon,
  InnovaftHalfIcon,
  SendIcon,
} from "../legal/common/Icons";

interface ChatMessage {
  type: "user" | "support";
  text: string;
  time: string;
  userName: string;
  delay: number;
  typingDuration: number;
  showCTA?: boolean;
}

const AnimatedChat: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [typingSide, setTypingSide] = useState<"user" | "support">("support");
  const [showChat, setShowChat] = useState<boolean>(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const chatMessages: ChatMessage[] = [
    {
      type: "user",
      userName: "Rakesh Olla",
      text: "Hi! I'm interested in your frontend course. Can you tell me how it works?",
      time: "10:01 AM",
      delay: 1000,
      typingDuration: 1500,
    },
    {
      type: "support",
      userName: "Innovaft",
      text: "Hi there! Absolutely. Our course includes HTML, CSS, JavaScript, React, live projects, and job prep.",
      time: "10:02 AM",
      delay: 2000,
      typingDuration: 1000,
    },
    {
      type: "support",
      userName: "Innovaft",
      text: "You'll also get internship + certification!",
      time: "10:02 AM",
      delay: 500,
      typingDuration: 800,
    },
    {
      type: "user",
      userName: "Rakesh Olla",
      text: "Wow, sounds great! How can I enroll?",
      time: "10:03 AM",
      delay: 1500,
      typingDuration: 1000,
    },
    {
      type: "support",
      userName: "Innovaft",
      text: "You can join directly by clicking the button below 👇",
      time: "10:03 AM",
      delay: 1000,
      typingDuration: 800,
      showCTA: true,
    },
  ];

  // Scroll to bottom when new messages appear
  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    }
  }, [currentStep, isTyping]);

  // Start animation when component mounts
  useEffect(() => {
    // Initial chat window animation
    setTimeout(() => setShowChat(true), 500);

    // Start the message loop
    const startMessageLoop = (): void => {
      let totalDelay = 1000;

      chatMessages.forEach((message, index) => {
        // Show typing indicator with correct side
        setTimeout(() => {
          setTypingSide(message.type);
          setIsTyping(true);
        }, totalDelay);

        // Show message after typing
        setTimeout(() => {
          setIsTyping(false);
          setCurrentStep(index + 1);
        }, totalDelay + message.typingDuration);

        totalDelay += message.typingDuration + message.delay;
      });

      // Reset after all messages
      setTimeout(() => {
        setCurrentStep(0);
        setShowChat(false);
        setTimeout(() => {
          setShowChat(true);
          startMessageLoop();
        }, 1000);
      }, totalDelay + 3000);
    };

    startMessageLoop();
  }, []);

  return (
    <div
      className={`bg-white/30 max-w-[374px] w-full backdrop-blur-[27px] p-3 sm:p-5 rounded-[28px] transition-all duration-500 transform ${
        showChat
          ? "scale-100 opacity-100 translate-y-0"
          : "scale-95 opacity-0 translate-y-4"
      }`}
    >
      <div
        className={`relative w-full flex items-center overflow-hidden max-w-[350px] justify-center border-[0.8px] border-white shadow-chat-box rounded-2xl`}
      >
        {/* Chat Window */}
        <div
          className={`bg-primary rounded-2xl w-full h-[300px] flex flex-col overflow-hidden`}
        >
          {/* Chat Header */}
          <div className="bg-primary text-white p-[14px_10px_7px_9px] flex items-center gap-1 flex-shrink-0">
            <Image
              src="images/png/rakesh.png"
              alt="user image"
              width={38}
              height={38}
              unoptimized
              sizes="100vw"
              className="w-[38px] h-[38px] object-cover rounded-full"
            />
            <div className="flex-1">
              <h4 className="font-medium text-xs !leading-[150%] tracking-normal text-white">
                Rakesh Olla
              </h4>
            </div>
            <CrossWhiteIcon className="w-[22px] h-[22px]" />
          </div>

          {/* Chat Messages Area */}
          <div
            className="flex-1 overflow-y-auto overflow-x-hidden pt-3 scrollbar_hidden rounded-t-2xl bg-white"
            style={{ scrollBehavior: "smooth" }}
            ref={messagesContainerRef}
          >
            {/* Messages */}
            <div className="px-3 pb-2">
              {chatMessages.slice(0, currentStep).map((message, index) => (
                <div
                  key={index}
                  className={`mb-3 animate-slideInUp ${
                    message.type === "user" ? "text-right" : "text-left"
                  }`}
                >
                  <div className="flex gap-1">
                    {message.type !== "user" && (
                      // <Image
                      //   src="images/svg/robert-fox-icon.svg"
                      //   alt="user image"
                      //   width={20}
                      //   height={20}
                      //   unoptimized
                      //   sizes="100vw"
                      //   className="w-5 h-5 object-cover rounded-full"
                      // />
                      <InnovaftHalfIcon />
                    )}

                    <div
                      className={`inline-block max-w-[80%] ${
                        message.type === "user"
                          ? "rounded-tl-2xl rounded-b-2xl text-right ml-auto bg-titanWhite text-gray-800"
                          : "rounded-tr-2xl rounded-b-2xl bg-primary text-white"
                      } px-2.5 pb-2 pt-1`}
                    >
                      <p
                        className={`text-sm font-medium tracking-normal ${
                          message.type !== "user"
                            ? "text-white"
                            : "text-mattBlack"
                        } `}
                      >
                        {message.userName}
                      </p>
                      <p
                        className={`text-xs font-normal ${
                          message.type !== "user"
                            ? "text-white"
                            : "text-shadeGrey"
                        }`}
                      >
                        {message.text}
                      </p>
                      <p
                        className={`text-xs font-normal mt-1 ${
                          message.type !== "user"
                            ? "text-white text-left"
                            : "text-mattBlack text-right"
                        }`}
                      >
                        {message.time}
                      </p>
                    </div>
                    {message.type === "user" && (
                      <Image
                        src="images/png/rakesh.png"
                        alt="user image"
                        width={20}
                        height={20}
                        unoptimized
                        sizes="100vw"
                        className="w-5 h-5 object-cover rounded-full"
                      />
                    )}
                  </div>
                  {message.showCTA && (
                    <div className="mt-2 flex justify-start">
                      <Link
                        href="https://wa.me/919114244000"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#25D366] text-white px-4 py-2 rounded-lg text-sm font-medium animate-pulse cursor-pointer"
                      >
                        Join Now
                      </Link>
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div
                  className={`mb-3 ${
                    typingSide === "user" ? "text-right" : "text-left"
                  }`}
                >
                  <div
                    className={`inline-block ${
                      typingSide === "user"
                        ? "bg-gray-100 rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl"
                        : "bg-primary rounded-tl-2xl rounded-tr-2xl rounded-br-2xl"
                    } px-4 py-3`}
                  >
                    <div className="flex gap-1">
                      <span
                        className={`w-2 h-2 ${
                          typingSide !== "user" ? "bg-white/70" : "bg-gray-400"
                        } rounded-full animate-bounce`}
                        style={{ animationDelay: "0ms" }}
                      ></span>
                      <span
                        className={`w-2 h-2 ${
                          typingSide !== "user" ? "bg-white/70" : "bg-gray-400"
                        } rounded-full animate-bounce`}
                        style={{ animationDelay: "150ms" }}
                      ></span>
                      <span
                        className={`w-2 h-2 ${
                          typingSide !== "user" ? "bg-white/70" : "bg-gray-400"
                        } rounded-full animate-bounce`}
                        style={{ animationDelay: "300ms" }}
                      ></span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Input Area - Fixed at bottom */}
          <div className="py-[12.5px] px-3.5 flex items-center justify-between gap-2 bg-titanWhite rounded-b-2xl">
            <input
              id="message"
              type="text"
              placeholder="Type your message..."
              className="bg-transparent text-xs text-shadeGrey placeholder:text-shadeGrey !leading-[150%] tracking-normal outline-none border-none font-normal"
              readOnly
            />
            <button className="text-primary text-2xl">
              <SendIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimatedChat;
