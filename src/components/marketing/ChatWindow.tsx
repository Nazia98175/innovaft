// components/ChatWindow.tsx
import React, { RefObject } from "react";
import Image from "next/image";
import Link from "next/link";
import { CrossWhiteIcon, InnovaftHalfIcon, SendIcon } from "../common/Icons";
import { ChatMessage } from "../common/Helper";

interface ChatWindowProps {
  messages: ChatMessage[];
  typing: boolean;
  typingSide: "user" | "support";
  messagesRef: RefObject<HTMLDivElement | null>;
}

const ChatWindow: React.FC<ChatWindowProps> = ({
  messages,
  typing,
  typingSide,
  messagesRef,
}) => {
  return (
    <div className="bg-gradient-to-t from-darkprimary to-[#3A5AFF] rounded-2xl w-full h-[300px] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-t from-darkprimary to-[#3A5AFF] text-white p-[14px_10px_7px_9px] flex items-center gap-1 flex-shrink-0">
        <Image
          src="images/rakesh-olla.jpg"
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

      {/* Messages */}
      <div
        className="flex-1 overflow-y-auto overflow-x-hidden pt-3 scrollbar_hidden rounded-t-2xl bg-white"
        ref={messagesRef}
      >
        <div className="px-3 pb-2">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`mb-3 animate-slideInUp ${
                message.type === "user" ? "text-right" : "text-left"
              }`}
            >
              <div className="flex gap-1">
                {message.type !== "user" && <InnovaftHalfIcon />}

                <div
                  className={`inline-block max-w-[80%] ${
                    message.type === "user"
                      ? "rounded-tl-2xl rounded-b-2xl ml-auto bg-titanWhite text-gray-800"
                      : "rounded-tr-2xl rounded-b-2xl bg-gradient-to-t from-darkprimary to-[#3A5AFF] text-white"
                  } px-2.5 pb-2 pt-1`}
                >
                  <p className="text-sm font-medium tracking-normal">
                    {message.userName}
                  </p>
                  <p className="text-xs font-normal">{message.text}</p>
                  <p className="text-xs font-normal mt-1 text-right">
                    {message.time}
                  </p>
                </div>

                {message.type === "user" && (
                  <Image
                    src="images/rakesh-olla.jpg"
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

          {/* Typing */}
          {typing && (
            <div
              className={`mb-3 ${
                typingSide === "user" ? "text-right" : "text-left"
              }`}
            >
              <div
                className={`inline-block ${
                  typingSide === "user"
                    ? "bg-gray-100 rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl"
                    : "bg-gradient-to-t from-darkprimary to-[#3A5AFF] rounded-tl-2xl rounded-tr-2xl rounded-br-2xl"
                } px-4 py-3`}
              >
                <div className="flex gap-1">
                  {[0, 150, 300].map((delay) => (
                    <span
                      key={delay}
                      className={`w-2 h-2 ${
                        typingSide !== "user" ? "bg-white/70" : "bg-gray-400"
                      } rounded-full animate-bounce`}
                      style={{ animationDelay: `${delay}ms` }}
                    ></span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input */}
      <div className="py-[12.5px] px-3.5 flex items-center justify-between gap-2 bg-titanWhite rounded-b-2xl">
        <input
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
  );
};

export default ChatWindow;
