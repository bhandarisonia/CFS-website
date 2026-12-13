"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { MessageSquare, X, Send, Sparkles, Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function PublicChatbotWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Hello! 👋 Welcome to Crossover Fintech Support. How can I help you today? Ask me about our Services, Pricing, or Support!",
      options: ["Our Services", "Pricing & Quote", "Talk to Human Agent"],
      time: "Just now",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    let sid = localStorage.getItem("cfs_website_chat_session");
    if (!sid) {
      sid = `web_${Math.random().toString(36).substring(2, 9)}_${Date.now()}`;
      localStorage.setItem("cfs_website_chat_session", sid);
    }
    setSessionId(sid);
  }, []);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollTop = messagesEndRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  // Hide on admin routes
  if (pathname && pathname.startsWith("/admin")) {
    return null;
  }

  const handleSendMessage = async (textOverride = null) => {
    const text = textOverride || inputText;
    if (!text.trim()) return;

    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg = { id: Date.now(), sender: "user", text, time };

    setMessages((prev) => [...prev, userMsg]);
    if (!textOverride) setInputText("");
    setIsTyping(true);

    try {
      const apiBase =
        process.env.NEXT_PUBLIC_API_URL ||
        "https://cfs-backend-4a33.onrender.com/api";
      const res = await fetch(`${apiBase}/chatbot/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel: "website",
          sessionId: sessionId || "web_guest",
          message: text,
        }),
      });

      const data = await res.json();
      setIsTyping(false);

      if (data.success && data.botMessage) {
        const botMsg = {
          id: Date.now() + 1,
          sender: "bot",
          text: data.botMessage.content,
          options: data.botMessage.options || [],
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, botMsg]);
      }
    } catch (err) {
      // Local fallback simulation if backend server is starting up
      setTimeout(() => {
        setIsTyping(false);
        let reply = "Thank you for reaching out! Our team provides web development, mobile app solutions, BPO, and enterprise AI integrations.";
        let options = ["Services", "Pricing", "Talk to Agent"];

        const lower = text.toLowerCase();
        if (lower.includes("price") || lower.includes("cost") || lower.includes("quote")) {
          reply = "Our custom software and AI solutions start from $999. Would you like a personalized quote?";
          options = ["Get Quote", "Contact Sales"];
        } else if (lower.includes("human") || lower.includes("agent") || lower.includes("support")) {
          reply = "🔔 Escalating your request to our customer support team. An agent will connect shortly!";
          options = ["Leave Message", "Main Menu"];
        }

        const botMsg = {
          id: Date.now() + 1,
          sender: "bot",
          text: reply,
          options,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, botMsg]);
      }, 600);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-r from-[#FD741E] to-[#ff8e43] text-white flex items-center justify-center shadow-[0_10px_25px_-5px_rgba(253,116,30,0.5)] border-2 border-white/20 transition-all cursor-pointer"
        aria-label="Open Chatbot"
      >
        {isOpen ? (
          <X size={26} />
        ) : (
          <div className="relative">
            <MessageSquare size={26} />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-400 border-2 border-[#FD741E] rounded-full animate-ping"></span>
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-400 border-2 border-[#FD741E] rounded-full"></span>
          </div>
        )}
      </motion.button>

      {/* Floating Chat Modal Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-20 right-0 w-[360px] sm:w-[400px] h-[540px] max-h-[calc(100vh-120px)] bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-gray-100"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#102A43] to-[#080F1A] p-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FD741E]/20 border border-[#FD741E]/40 flex items-center justify-center text-[#FD741E]">
                  <Bot size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white flex items-center gap-1.5">
                    Aura AI Assistant <Sparkles size={14} className="text-[#FD741E]" />
                  </h3>
                  <p className="text-[11px] text-green-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span> Online • Omnichannel Support
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Message Feed */}
            <div
              ref={messagesEndRef}
              className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#080F1A]/60 custom-scrollbar"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-xs md:text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-[#FD741E] to-[#ff8c3a] text-white rounded-tr-none shadow-md"
                        : "bg-white/10 text-gray-100 rounded-tl-none border border-white/10 shadow-sm"
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>

                    {/* Quick Options Chips */}
                    {msg.sender === "bot" && msg.options && msg.options.length > 0 && (
                      <div className="mt-3 pt-2 border-t border-white/10 flex flex-wrap gap-1.5">
                        {msg.options.map((opt, i) => (
                          <button
                            key={i}
                            onClick={() => handleSendMessage(opt)}
                            className="px-2.5 py-1 text-[11px] bg-[#FD741E]/15 hover:bg-[#FD741E] text-[#FD741E] hover:text-white font-semibold rounded-lg transition-all text-left"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] text-gray-500 mt-1 px-1">{msg.time}</span>
                </div>
              ))}

              {isTyping && (
                <div className="bg-white/10 border border-white/10 text-gray-400 px-4 py-2 rounded-2xl text-xs rounded-tl-none w-28 animate-pulse">
                  Aura AI typing...
                </div>
              )}
            </div>

            {/* Input Bar */}
            <div className="p-3 bg-[#102A43] border-t border-white/10 flex items-center gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Ask Aura anything..."
                className="flex-1 bg-white/5 border border-white/10 text-white placeholder-gray-400 px-4 py-2.5 rounded-full text-xs md:text-sm outline-none focus:border-[#FD741E]"
              />
              <button
                onClick={() => handleSendMessage()}
                className="w-10 h-10 rounded-full bg-[#FD741E] hover:bg-[#ff8e43] text-white flex items-center justify-center font-bold shadow-md hover:scale-105 transition-all"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
