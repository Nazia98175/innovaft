import React, { useState, useEffect } from "react";

const AnimatedChat = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [showChat, setShowChat] = useState(false);

  const chatMessages = [
    {
      type: "user",
      text: "Hi! I'm interested in your frontend course. Can you tell me how it works?",
      time: "10:01 AM",
      delay: 1000,
      typingDuration: 1500,
    },
    {
      type: "support",
      text: "Hi there! Absolutely. Our course includes HTML, CSS, JavaScript, React, live projects, and job prep.",
      time: "10:02 AM",
      delay: 2000,
      typingDuration: 1000,
    },
    {
      type: "support",
      text: "You'll also get internship + certification!",
      time: "10:02 AM",
      delay: 500,
      typingDuration: 800,
    },
    {
      type: "user",
      text: "Wow, sounds great! How can I enroll?",
      time: "10:03 AM",
      delay: 1500,
      typingDuration: 1000,
    },
    {
      type: "support",
      text: "You can join directly by clicking the button below 👇",
      time: "10:03 AM",
      delay: 1000,
      typingDuration: 800,
      showCTA: true,
    },
  ];

  useEffect(() => {
    // Initial chat window animation
    setTimeout(() => setShowChat(true), 500);

    // Start the message loop
    const startMessageLoop = () => {
      let totalDelay = 1000;

      chatMessages.forEach((_, index) => {
        // Show typing indicator
        setTimeout(() => {
          setIsTyping(true);
        }, totalDelay);

        // Show message after typing
        setTimeout(() => {
          setIsTyping(false);
          setCurrentStep(index + 1);
        }, totalDelay + chatMessages[index].typingDuration);

        totalDelay +=
          chatMessages[index].typingDuration + chatMessages[index].delay;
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
    <div className="relative w-full h-[400px] flex items-center justify-center">
      <div
        className={`bg-white rounded-2xl shadow-2xl w-[320px] h-[380px] overflow-hidden transition-all duration-500 transform ${
          showChat
            ? "scale-100 opacity-100 translate-y-0"
            : "scale-95 opacity-0 translate-y-4"
        }`}
      >
        <div className="bg-[#4B5EFF] text-white p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <span className="text-[#4B5EFF] font-bold">G</span>
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-sm">Guy Hawkins</h4>
          </div>
          <button className="text-white text-xl">✕</button>
        </div>

        <div className="text-center py-2">
          <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            10:05 PM
          </span>
        </div>
        <div className="flex-1 px-4 pb-4 overflow-y-auto">
          {chatMessages.slice(0, currentStep).map((message, index) => (
            <div
              key={index}
              className={`mb-3 animate-slideInUp ${
                message.type === "user" ? "text-right" : "text-left"
              }`}
            >
              <div
                className={`inline-block max-w-[80%] ${
                  message.type === "user"
                    ? "bg-[#4B5EFF] text-white rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl"
                    : "bg-gray-100 text-gray-800 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl"
                } px-4 py-2`}
              >
                <p className="text-sm">{message.text}</p>
                <p className="text-xs opacity-70 mt-1">{message.time}</p>
              </div>
              {message.showCTA && (
                <button className="mt-2 bg-[#25D366] text-white px-4 py-2 rounded-lg text-sm font-medium animate-pulse">
                  Join Now
                </button>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="text-left mb-3">
              <div className="inline-block bg-gray-100 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl px-4 py-3">
                <div className="flex gap-1">
                  <span
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0ms" }}
                  ></span>
                  <span
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  ></span>
                  <span
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  ></span>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="border-t p-3 flex items-center gap-2">
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-1 px-3 py-2 bg-gray-100 rounded-full text-sm outline-none"
          />
          <button className="text-[#4B5EFF] text-2xl">▶</button>
        </div>
      </div>
      {/* <div
        className={`absolute bottom-4 right-4 w-16 h-16 bg-[#4B5EFF] rounded-full flex items-center justify-center transition-all duration-300 ${
          showChat ? "scale-100" : "scale-110"
        }`}
      >
        <svg
          className="w-8 h-8 text-white"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
            clipRule="evenodd"
          />
        </svg>
      </div> */}
    </div>
  );
};

const GetStarted = () => {
  return (
    <section className="bg-get-started rounded-t-[40px] md:rounded-t-[80px] pt-[22px] sm:pt-[50px] md:pt-[60px] lg:pt-[72px] pb-8 relative">
      <div className="max-w-[1140px] w-full px-4 flex flex-col-reverse md:flex-row justify-between items-center md:items-start gap-6 mx-auto relative">
        <img
          className="absolute right-[388px] max-w-[170px] top-26 w-full hidden lg:block"
          src="/images/svg/get-started-arrow.svg"
          alt="get started"
        />
        <div className="max-w-[610px] w-full text-center md:text-start">
          <h3 className="title-heading text-mattBlack whitespace-nowrap">
            🚀 Ready to <span className="text-primary"> Get Started?</span>
          </h3>
          <p className="small-title text-shadeGrey pt-2 pb-6 xl:max-w-[80%]">
            Innovaft is your gateway to industry-ready IT education and expert
            website development. Join our courses or explore our client services
            — we're just a message away!{" "}
            <span className="block mt-2">✅ Instant replies</span>{" "}
            <span className="block">✅ Personalized guidance</span> ✅ Free
            consultation [💬 Connect on WhatsApp]
          </p>
          <div className="flex justify-center md:justify-start items-center">
            <a
              href="https://wa.me/919114244000"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="whatsapp-btn-style">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
                </svg>
                Connect On WhatsApp
              </button>
            </a>
          </div>
        </div>

        <AnimatedChat />
        <span className="hidden md:block max-w-[170px] lg:max-w-[240px] w-full absolute bottom-[-119px] lg:bottom-[-153px] left-[50%] transform -translate-x-1/2"></span>
      </div>

      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slideInUp {
          animation: slideInUp 0.3s ease-out;
        }
      `}</style>
    </section>
  );
};

export default GetStarted;
