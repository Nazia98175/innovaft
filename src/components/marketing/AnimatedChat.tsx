import React, { useEffect, useRef, useState } from "react";
import ChatWindow from "./ChatWindow";
import { chatMessages } from "../common/Helper";
import { ChatMessage } from "../common/Helper";

const AnimatedChat: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [typingSide, setTypingSide] = useState<"user" | "support">("support");
  const [showChat, setShowChat] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    }
  }, [currentStep, isTyping]);

  useEffect(() => {
    setTimeout(() => setShowChat(true), 500);

    const startMessageLoop = () => {
      let totalDelay = 1000;

      chatMessages.forEach((msg, index) => {
        setTimeout(() => {
          setTypingSide(msg.type);
          setIsTyping(true);
        }, totalDelay);

        setTimeout(() => {
          setIsTyping(false);
          setCurrentStep(index + 1);
        }, totalDelay + msg.typingDuration);

        totalDelay += msg.typingDuration + msg.delay;
      });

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
      <div className="relative w-full flex items-center overflow-hidden max-w-[350px] justify-center border-[0.8px] border-white shadow-chat-box rounded-2xl">
        <ChatWindow
          messages={chatMessages.slice(0, currentStep)}
          typing={isTyping}
          typingSide={typingSide}
          messagesRef={messagesContainerRef}
        />
      </div>
    </div>
  );
};

export default AnimatedChat;
