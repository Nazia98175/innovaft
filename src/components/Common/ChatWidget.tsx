"use client";

import { useState } from "react";
import { X, Send } from "lucide-react";
import Image from "next/image";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      name: "Robert Fox",
      text: "Hi there! How can I help you today?",
      time: "10:05 PM",
      avatar: "/images/svg/avatar-profile.svg",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      name: "You",
      text: input,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      avatar: "/images/svg/innovaft-skill-logo.svg",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // Convert UI messages to API expected format { role, content }
      const apiMessages = [
        ...messages.map((msg) => ({
          role: msg.sender === "user" ? "user" : "assistant",
          content: msg.text,
        })),
        { role: "user", content: input },
      ];

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("API error response text:", errorText);
        throw new Error("API response not OK");
      }

      const data = await res.json();

      const botMessage = {
        sender: "bot",
        name: "Bot",
        text: data.reply || "Sorry, I couldn't respond.",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        avatar: "/images/svg/innovaft-skill-logo.svg",
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Fetch failed:", error);
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          name: "Bot",
          text: "Sorry, something went wrong.",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          avatar: "/images/svg/innovaft-skill-logo.svg",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-poppins">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-all flex items-center gap-2"
        >
          Chat
        </button>
      ) : (
        <div className="w-[300px] bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-[#2962ff] text-white px-4 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Image
                src="/images/svg/innovaft-skill-logo.svg"
                alt="Bot"
                width={24}
                height={24}
              />
              <span className="font-semibold text-sm">Guy Hawkins</span>
            </div>
            <button onClick={() => setIsOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="max-h-[280px] overflow-y-auto p-3 space-y-4 text-sm">
            {messages.map((msg, idx) => (
              <div key={idx} className="space-y-1">
                {msg.sender === "bot" ? (
                  <>
                    <div className="flex items-center gap-2">
                      <Image
                        src={msg.avatar || "/images/svg/avatar-profile.svg"}
                        alt="Bot Avatar"
                        width={24}
                        height={24}
                        className="rounded-full"
                      />
                      <span className="font-medium text-xs text-gray-700">
                        {msg.name}
                      </span>
                    </div>
                    <div className="bg-gray-100 p-2 rounded-lg max-w-[80%] text-gray-800">
                      {msg.text}
                    </div>
                    <span className="text-xs text-gray-400">{msg.time}</span>
                  </>
                ) : (
                  <div className="text-right ml-auto max-w-[80%]">
                    <div className="flex items-center justify-end gap-2">
                      <span className="font-medium text-xs text-[#2962ff]">
                        {msg.name}
                      </span>
                      <Image
                        src="/images/svg/innovaft-skill-logo.svg"
                        alt="User Logo"
                        width={20}
                        height={20}
                      />
                    </div>
                    <div className="bg-[#2962ff] text-white p-2 rounded-lg mt-1">
                      {msg.text}
                    </div>
                    <span className="text-xs text-gray-400 block mt-1">
                      {msg.time}
                    </span>
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="text-xs text-gray-400 italic">Typing...</div>
            )}
          </div>

          {/* Input */}
          <div className="border-t px-3 py-2 flex items-center gap-2">
            <input
              type="text"
              className="flex-1 text-sm outline-none placeholder:text-gray-400"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              disabled={isLoading}
            />
            <button onClick={handleSend} disabled={isLoading}>
              <Send className="text-[#2962ff] w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
