"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Smartphone,
  Globe,
  Instagram,
  PhoneCall,
  Send,
  Bot,
  User,
  Settings,
  Database,
  Code,
  Inbox,
  Sparkles,
  CheckCircle2,
  RefreshCw,
  Copy,
  Plus,
  Trash2,
  Sliders,
  Zap,
  ShieldCheck,
  CheckCheck,
  ArrowRight
} from "lucide-react";

const CHATBOT_API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://cfs-backend-4a33.onrender.com/api";
const CHATBOT_SITE_URL = "https://www.crossoverfintechsupport.com";

export default function ChatbotAdminPage() {
  const [activeTab, setActiveTab] = useState("simulator"); // simulator | inbox | knowledge | integrations
  const [selectedPlatform, setSelectedPlatform] = useState("whatsapp"); // whatsapp | instagram | website | mobile_app

  // Simulator State
  const [messages, setMessages] = useState({
    whatsapp: [
      { id: 1, sender: "bot", text: "Hello! 👋 Welcome to WhatsApp Support. How can I help you today?", timestamp: "10:30 AM", options: ["Services", "Pricing", "Talk to Agent"] },
    ],
    instagram: [
      { id: 1, sender: "bot", text: "Hey there! ✨ Thanks for DMing us on Instagram. What can we build for you?", timestamp: "10:31 AM", options: ["View Portfolio", "Get Quote"] },
    ],
    website: [
      { id: 1, sender: "bot", text: "Hi! 👋 Welcome to our website! How can I assist you today?", timestamp: "10:32 AM", options: ["Web Services", "Contact Team"] },
    ],
    mobile_app: [
      { id: 1, sender: "bot", text: "Welcome to our Mobile App Assistant! How can I help your journey?", timestamp: "10:33 AM", options: ["App Features", "Account Help"] },
    ],
  });

  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activeSessionId, setActiveSessionId] = useState(`session_preview_${Date.now()}`);

  // Analytics & Config State
  const [analytics, setAnalytics] = useState({
    totalSessions: 248,
    totalMessages: 1420,
    handoffCount: 18,
    channelBreakdown: { whatsapp: 84, instagram: 62, website: 75, mobile_app: 27 },
    avgResponseTime: "0.8s",
    satisfactionRate: "96.4%",
  });

  const [botConfig, setBotConfig] = useState({
    botName: "Aura Omnichannel AI",
    welcomeMessage: "Hello! 👋 Welcome to our platform. How can I help you today?",
    systemPrompt: "You are an intelligent, friendly omnichannel customer service AI representative.",
    primaryColor: "#3B82F6",
    fallbackMessage: "I'm not quite sure about that specific detail. Type 'agent' to speak with a human support representative!",
    faqs: [
      { id: "1", question: "What services do you offer?", answer: "We provide web development, mobile app development, AI chatbots, and cloud architecture.", keywords: "services, offer, work" },
      { id: "2", question: "What are your pricing plans?", answer: "Our custom app and AI solutions start from $999. Contact us for a free scope estimation!", keywords: "pricing, cost, price" },
      { id: "3", question: "How do I connect WhatsApp or Instagram?", answer: "Go to the Integrations tab in this dashboard to copy your webhook URL and secret token!", keywords: "whatsapp, instagram, integration" },
    ],
  });

  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const [selectedMobileTech, setSelectedMobileTech] = useState("react_native"); // react_native | flutter | curl

  // Inbox & Sessions State
  const [sessionsList, setSessionsList] = useState([
    { id: "wa_9876543210", name: "Alex Rivera", handle: "+1 555-0192", channel: "whatsapp", lastMsg: "What are your pricing plans?", status: "active", time: "2m ago" },
    { id: "ig_designer_john", name: "John Doe (@john_design)", handle: "@john_design", channel: "instagram", lastMsg: "Can I connect Instagram DM to bot?", status: "active", time: "14m ago" },
    { id: "web_8829102", name: "Visitor #8829", handle: "192.168.1.1", channel: "website", lastMsg: "Escalated to human support agent", status: "agent_handoff", time: "1h ago" },
    { id: "app_user_304", name: "Sarah Connor", handle: "sarah@app.com", channel: "mobile_app", lastMsg: "Thanks for the quick response!", status: "active", time: "3h ago" },
  ]);
  const [selectedInboxSession, setSelectedInboxSession] = useState(sessionsList[0]);
  const [inboxMessages, setInboxMessages] = useState([
    { id: 1, sender: "user", text: "Hello, I am interested in building a mobile application.", time: "10:15 AM" },
    { id: 2, sender: "bot", text: "We provide full-stack web and mobile application development! What feature set are you looking for?", time: "10:15 AM" },
    { id: 3, sender: "user", text: "What are your pricing plans?", time: "10:16 AM" },
    { id: 4, sender: "bot", text: "Our custom app and AI solutions start from $999. Contact us for a free scope estimation!", time: "10:16 AM" },
  ]);
  const [agentInputText, setAgentInputText] = useState("");

  const chatContainerRef = useRef(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, selectedPlatform, isTyping]);

  // Handle Send Message in Simulator
  const handleSendMessage = async (textOverride = null) => {
    const text = textOverride || inputMessage;
    if (!text.trim()) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = { id: Date.now(), sender: "user", text, timestamp };

    setMessages((prev) => ({
      ...prev,
      [selectedPlatform]: [...prev[selectedPlatform], userMsg],
    }));

    if (!textOverride) setInputMessage("");
    setIsTyping(true);

    try {
      // Call backend API
      const res = await fetch(`${CHATBOT_API_BASE}/chatbot/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel: selectedPlatform,
          sessionId: activeSessionId,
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
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => ({
          ...prev,
          [selectedPlatform]: [...prev[selectedPlatform], botMsg],
        }));
      }
    } catch (error) {
      // Fallback local simulation if backend API is offline
      setTimeout(() => {
        setIsTyping(false);
        let replyText = botConfig.fallbackMessage;
        let options = ["Services", "Pricing", "Human Agent"];

        const lower = text.toLowerCase();
        if (lower.includes("price") || lower.includes("cost") || lower.includes("pricing")) {
          replyText = "Our custom solutions start from $999. Would you like a free consultation?";
          options = ["Schedule Call", "Talk to Sales"];
        } else if (lower.includes("service") || lower.includes("what do you do")) {
          replyText = "We offer Web Development, Mobile Apps, WhatsApp & Instagram AI Automation, and Cloud Systems!";
          options = ["Pricing", "Integrations"];
        } else if (lower.includes("human") || lower.includes("agent")) {
          replyText = `🔔 Transferring your ${selectedPlatform.toUpperCase()} conversation to a live agent. Someone will be with you shortly!`;
          options = ["Leave Email"];
        }

        const botMsg = {
          id: Date.now() + 1,
          sender: "bot",
          text: replyText,
          options,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        setMessages((prev) => ({
          ...prev,
          [selectedPlatform]: [...prev[selectedPlatform], botMsg],
        }));
      }, 700);
    }
  };

  // Handle Agent Reply in Inbox
  const handleSendAgentReply = () => {
    if (!agentInputText.trim()) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg = { id: Date.now(), sender: "agent", text: agentInputText, time };
    setInboxMessages((prev) => [...prev, newMsg]);
    setAgentInputText("");
  };

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Page Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0B1727] via-[#112238] to-[#0B1727] p-8 border border-white/10 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-[#FD741E]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FD741E] bg-[#FD741E]/10 rounded-full border border-[#FD741E]/20">
                Omnichannel AI Studio
              </span>
              <span className="flex items-center gap-1.5 text-xs text-green-400 font-semibold bg-green-500/10 px-2.5 py-0.5 rounded-full border border-green-500/20">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span> Live Gateway
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Multi-Platform Chatbot Engine
            </h1>
            <p className="text-gray-400 mt-2 max-w-2xl text-sm md:text-base">
              Deploy, test, and manage one unified AI Chatbot across <strong className="text-white">WhatsApp</strong>, <strong className="text-white">Instagram DM</strong>, <strong className="text-white">Website UI</strong>, and <strong className="text-white">Application UI</strong>.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab("simulator")}
              className={`px-5 py-3 rounded-xl font-bold text-sm transition-all duration-300 flex items-center gap-2 ${
                activeTab === "simulator"
                  ? "bg-[#FD741E] text-white shadow-lg shadow-[#FD741E]/30"
                  : "bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10"
              }`}
            >
              <Smartphone size={18} /> Platform Simulator
            </button>
            <button
              onClick={() => setActiveTab("inbox")}
              className={`px-5 py-3 rounded-xl font-bold text-sm transition-all duration-300 flex items-center gap-2 ${
                activeTab === "inbox"
                  ? "bg-[#FD741E] text-white shadow-lg shadow-[#FD741E]/30"
                  : "bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10"
              }`}
            >
              <Inbox size={18} /> Unified Inbox
            </button>
          </div>
        </div>

        {/* Analytics Counter Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-white/10">
          <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Total Conversations</p>
            <p className="text-2xl font-black text-white mt-1">{analytics.totalSessions}</p>
            <span className="text-[11px] text-green-400 font-bold">↑ 14% this week</span>
          </div>
          <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Messages Processed</p>
            <p className="text-2xl font-black text-white mt-1">{analytics.totalMessages}</p>
            <span className="text-[11px] text-blue-400 font-bold">99.8% AI Resolved</span>
          </div>
          <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Avg Response Time</p>
            <p className="text-2xl font-black text-white mt-1">{analytics.avgResponseTime}</p>
            <span className="text-[11px] text-yellow-400 font-bold">Instant Multithread</span>
          </div>
          <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Customer CSAT</p>
            <p className="text-2xl font-black text-white mt-1">{analytics.satisfactionRate}</p>
            <span className="text-[11px] text-purple-400 font-bold">Based on 1.4k chats</span>
          </div>
        </div>
      </div>

      {/* Primary Navigation Tabs */}
      <div className="flex border-b border-white/10 gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab("simulator")}
          className={`px-6 py-3 font-bold text-sm rounded-t-xl transition-all flex items-center gap-2 border-b-2 ${
            activeTab === "simulator"
              ? "border-[#FD741E] text-[#FD741E] bg-white/5"
              : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
          }`}
        >
          <Smartphone size={18} /> Multi-Platform Simulator
        </button>

        <button
          onClick={() => setActiveTab("inbox")}
          className={`px-6 py-3 font-bold text-sm rounded-t-xl transition-all flex items-center gap-2 border-b-2 ${
            activeTab === "inbox"
              ? "border-[#FD741E] text-[#FD741E] bg-white/5"
              : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
          }`}
        >
          <Inbox size={18} /> Omnichannel Inbox
        </button>

        <button
          onClick={() => setActiveTab("knowledge")}
          className={`px-6 py-3 font-bold text-sm rounded-t-xl transition-all flex items-center gap-2 border-b-2 ${
            activeTab === "knowledge"
              ? "border-[#FD741E] text-[#FD741E] bg-white/5"
              : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
          }`}
        >
          <Database size={18} /> Knowledge Base & FAQs
        </button>

        <button
          onClick={() => setActiveTab("integrations")}
          className={`px-6 py-3 font-bold text-sm rounded-t-xl transition-all flex items-center gap-2 border-b-2 ${
            activeTab === "integrations"
              ? "border-[#FD741E] text-[#FD741E] bg-white/5"
              : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
          }`}
        >
          <Code size={18} /> Integration & API Keys
        </button>
      </div>

      {/* TAB 1: MULTI-PLATFORM SIMULATOR */}
      {activeTab === "simulator" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Platform Switcher & Config Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#0B1221] border border-white/10 rounded-3xl p-6 shadow-xl space-y-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Sliders size={20} className="text-[#FD741E]" /> Select Target Platform
              </h3>
              <p className="text-xs text-gray-400">
                Experience how your AI bot dynamically renders styled messages & interactive chips across each destination channel:
              </p>

              <div className="space-y-3">
                {/* WhatsApp */}
                <button
                  onClick={() => setSelectedPlatform("whatsapp")}
                  className={`w-full p-4 rounded-2xl text-left border transition-all flex items-center justify-between ${
                    selectedPlatform === "whatsapp"
                      ? "bg-[#25D366]/10 border-[#25D366] text-white shadow-lg"
                      : "bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#25D366] flex items-center justify-center text-white shadow-md">
                      <PhoneCall size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white">WhatsApp Business</h4>
                      <p className="text-[11px] text-gray-400">Meta Cloud API / iOS & Android</p>
                    </div>
                  </div>
                  {selectedPlatform === "whatsapp" && <CheckCircle2 size={20} className="text-[#25D366]" />}
                </button>

                {/* Instagram DM */}
                <button
                  onClick={() => setSelectedPlatform("instagram")}
                  className={`w-full p-4 rounded-2xl text-left border transition-all flex items-center justify-between ${
                    selectedPlatform === "instagram"
                      ? "bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-pink-500 text-white shadow-lg"
                      : "bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 flex items-center justify-center text-white shadow-md">
                      <Instagram size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white">Instagram Direct</h4>
                      <p className="text-[11px] text-gray-400">Meta Graph API / DMs</p>
                    </div>
                  </div>
                  {selectedPlatform === "instagram" && <CheckCircle2 size={20} className="text-pink-500" />}
                </button>

                {/* Website UI */}
                <button
                  onClick={() => setSelectedPlatform("website")}
                  className={`w-full p-4 rounded-2xl text-left border transition-all flex items-center justify-between ${
                    selectedPlatform === "website"
                      ? "bg-blue-500/10 border-blue-500 text-white shadow-lg"
                      : "bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center text-white shadow-md">
                      <Globe size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white">Website UI Widget</h4>
                      <p className="text-[11px] text-gray-400">Embeddable JS Floating Widget</p>
                    </div>
                  </div>
                  {selectedPlatform === "website" && <CheckCircle2 size={20} className="text-blue-500" />}
                </button>

                {/* Mobile Application UI */}
                <button
                  onClick={() => setSelectedPlatform("mobile_app")}
                  className={`w-full p-4 rounded-2xl text-left border transition-all flex items-center justify-between ${
                    selectedPlatform === "mobile_app"
                      ? "bg-purple-500/10 border-purple-500 text-white shadow-lg"
                      : "bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white shadow-md">
                      <Smartphone size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white">Application UI</h4>
                      <p className="text-[11px] text-gray-400">Native React Native / Flutter SDK</p>
                    </div>
                  </div>
                  {selectedPlatform === "mobile_app" && <CheckCircle2 size={20} className="text-purple-500" />}
                </button>
              </div>

              {/* Quick Preset Prompts */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <p className="text-xs font-bold text-gray-300 uppercase tracking-wider">Test Sample Prompts:</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleSendMessage("What services do you offer?")}
                    className="px-3 py-1.5 text-xs bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl border border-white/10 transition-all text-left"
                  >
                    💡 "What services do you offer?"
                  </button>
                  <button
                    onClick={() => handleSendMessage("What are your pricing plans?")}
                    className="px-3 py-1.5 text-xs bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl border border-white/10 transition-all text-left"
                  >
                    💰 "What are your pricing plans?"
                  </button>
                  <button
                    onClick={() => handleSendMessage("Talk to a real support agent")}
                    className="px-3 py-1.5 text-xs bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl border border-white/10 transition-all text-left"
                  >
                    🙋‍♂️ "Talk to human agent"
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Live Device Simulator Frame */}
          <div className="lg:col-span-8 flex justify-center">
            {/* WHATSAPP UI SIMULATOR */}
            {selectedPlatform === "whatsapp" && (
              <div className="w-full max-w-[440px] h-[680px] bg-[#0b141a] rounded-[40px] border-[12px] border-gray-900 shadow-2xl overflow-hidden flex flex-col relative font-sans">
                {/* Phone Notch / Header */}
                <div className="bg-[#202c33] px-4 py-3 text-white flex items-center justify-between border-b border-[#222d34]">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white font-black text-sm">
                        WA
                      </div>
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#202c33]"></span>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-gray-100 flex items-center gap-1">
                        Aura Business Support <BadgeCheck />
                      </h4>
                      <p className="text-[11px] text-[#8696a0]">WhatsApp Verified Business • Online</p>
                    </div>
                  </div>
                </div>

                {/* Message Feed */}
                <div
                  ref={chatContainerRef}
                  className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#0b141a] bg-[radial-gradient(#1f2c34_1px,transparent_1px)] [background-size:16px_16px]"
                >
                  {messages.whatsapp.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`max-w-[82%] px-3.5 py-2 rounded-2xl text-sm relative ${
                          msg.sender === "user"
                            ? "bg-[#005c4b] text-white rounded-tr-none shadow-md"
                            : "bg-[#202c33] text-gray-100 rounded-tl-none shadow-md"
                        }`}
                      >
                        <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>

                        {/* Quick Reply Chips for Bot */}
                        {msg.sender === "bot" && msg.options && msg.options.length > 0 && (
                          <div className="mt-3 pt-2 border-t border-white/10 flex flex-wrap gap-1.5">
                            {msg.options.map((opt, i) => (
                              <button
                                key={i}
                                onClick={() => handleSendMessage(opt)}
                                className="px-2.5 py-1 text-xs bg-[#2a3942] hover:bg-[#25D366] text-[#25D366] hover:text-black font-semibold rounded-lg transition-all"
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-gray-400">
                          <span>{msg.timestamp}</span>
                          {msg.sender === "user" && <CheckCheck size={14} className="text-[#53bdeb]" />}
                        </div>
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="bg-[#202c33] text-gray-400 px-4 py-2 rounded-2xl text-xs rounded-tl-none w-28 animate-pulse">
                      WhatsApp Typing...
                    </div>
                  )}
                </div>

                {/* Input Bar */}
                <div className="bg-[#202c33] p-3 flex items-center gap-2 border-t border-[#222d34]">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Type a WhatsApp message..."
                    className="flex-1 bg-[#2a3942] text-white placeholder-gray-400 px-4 py-2.5 rounded-full text-sm outline-none border border-transparent focus:border-[#25D366]"
                  />
                  <button
                    onClick={() => handleSendMessage()}
                    className="w-10 h-10 rounded-full bg-[#25D366] text-black flex items-center justify-center font-bold hover:scale-105 transition-transform"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* INSTAGRAM DM SIMULATOR */}
            {selectedPlatform === "instagram" && (
              <div className="w-full max-w-[440px] h-[680px] bg-black text-white rounded-[40px] border-[12px] border-gray-900 shadow-2xl overflow-hidden flex flex-col relative font-sans">
                {/* Instagram Header */}
                <div className="bg-neutral-900 px-4 py-3 flex items-center justify-between border-b border-neutral-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600">
                      <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-xs font-bold">
                        IG
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white flex items-center gap-1">
                        aura_official <span className="w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center text-[8px]">✓</span>
                      </h4>
                      <p className="text-[11px] text-gray-400">Active now • Instagram Business</p>
                    </div>
                  </div>
                </div>

                {/* Message Feed */}
                <div ref={chatContainerRef} className="flex-1 p-4 overflow-y-auto space-y-3 bg-black">
                  {messages.instagram.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`max-w-[82%] px-4 py-2.5 rounded-2xl text-sm relative ${
                          msg.sender === "user"
                            ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-br-sm"
                            : "bg-neutral-800 text-gray-100 rounded-bl-sm border border-neutral-700"
                        }`}
                      >
                        <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>

                        {msg.sender === "bot" && msg.options && msg.options.length > 0 && (
                          <div className="mt-3 pt-2 border-t border-neutral-700 flex flex-wrap gap-1.5">
                            {msg.options.map((opt, i) => (
                              <button
                                key={i}
                                onClick={() => handleSendMessage(opt)}
                                className="px-3 py-1 text-xs bg-pink-500/20 hover:bg-pink-500 text-pink-400 hover:text-white font-medium rounded-full transition-all"
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="bg-neutral-800 text-gray-400 px-4 py-2 rounded-2xl text-xs w-28 animate-pulse">
                      IG Assistant typing...
                    </div>
                  )}
                </div>

                {/* Input Bar */}
                <div className="bg-neutral-900 p-3 flex items-center gap-2 border-t border-neutral-800">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Message..."
                    className="flex-1 bg-neutral-800 text-white placeholder-gray-500 px-4 py-2.5 rounded-full text-sm outline-none border border-neutral-700 focus:border-pink-500"
                  />
                  <button
                    onClick={() => handleSendMessage()}
                    className="text-pink-500 font-bold text-sm px-3 hover:text-pink-400"
                  >
                    Send
                  </button>
                </div>
              </div>
            )}

            {/* WEBSITE UI SIMULATOR */}
            {selectedPlatform === "website" && (
              <div className="w-full max-w-[500px] h-[680px] bg-slate-900 rounded-[30px] border-4 border-slate-700 shadow-2xl flex flex-col relative overflow-hidden">
                {/* Website Demo Header */}
                <div className="bg-slate-800 px-4 py-2.5 border-b border-slate-700 flex items-center justify-between text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                    <span className="w-3 h-3 rounded-full bg-green-500"></span>
                  </div>
                  <div className="bg-slate-900 px-6 py-1 rounded-md text-slate-400 font-mono text-[11px]">
                    https://yourbrand.com
                  </div>
                </div>

                {/* Mock Website Page Body */}
                <div className="flex-1 bg-slate-950 p-6 flex flex-col justify-center items-center text-center relative overflow-hidden">
                  <div className="space-y-3 max-w-sm">
                    <h3 className="text-xl font-bold text-white">Your Official Store & Service Hub</h3>
                    <p className="text-xs text-slate-400">
                      The floating AI chat widget sits seamlessly in the bottom right corner of your web page.
                    </p>
                  </div>

                  {/* Floating Website Widget Window */}
                  <div className="absolute bottom-4 right-4 w-[340px] h-[480px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col text-left overflow-hidden text-gray-800">
                    <div className="bg-blue-600 text-white p-3.5 flex items-center justify-between">
                      <div className="flex items-center gap-2 font-bold text-sm">
                        <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
                        Aura Web Assistant
                      </div>
                      <span className="text-xs opacity-80">Online</span>
                    </div>

                    <div ref={chatContainerRef} className="flex-1 p-3 overflow-y-auto space-y-2.5 bg-gray-50 text-xs">
                      {messages.website.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                        >
                          <div
                            className={`max-w-[85%] px-3 py-2 rounded-xl ${
                              msg.sender === "user"
                                ? "bg-blue-600 text-white rounded-tr-none"
                                : "bg-white text-gray-800 border border-gray-200 shadow-sm rounded-tl-none"
                            }`}
                          >
                            <p>{msg.text}</p>
                            {msg.sender === "bot" && msg.options && (
                              <div className="mt-2 flex flex-wrap gap-1">
                                {msg.options.map((opt, i) => (
                                  <button
                                    key={i}
                                    onClick={() => handleSendMessage(opt)}
                                    className="px-2 py-0.5 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white font-medium rounded-full text-[10px] transition-all"
                                  >
                                    {opt}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-2 bg-white border-t border-gray-200 flex gap-2">
                      <input
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                        placeholder="Type website message..."
                        className="flex-1 border border-gray-200 px-3 py-1.5 rounded-full text-xs outline-none focus:border-blue-600"
                      />
                      <button
                        onClick={() => handleSendMessage()}
                        className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs"
                      >
                        ➔
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* APPLICATION UI SIMULATOR */}
            {selectedPlatform === "mobile_app" && (
              <div className="w-full max-w-[440px] h-[680px] bg-indigo-950 rounded-[40px] border-[12px] border-gray-900 shadow-2xl overflow-hidden flex flex-col relative font-sans text-white">
                {/* Mobile App Header */}
                <div className="bg-indigo-900 px-4 py-3 flex items-center justify-between border-b border-indigo-800">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-purple-500 flex items-center justify-center text-white font-bold text-xs">
                      APP
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white">Native App In-App Assistant</h4>
                      <p className="text-[11px] text-indigo-200">React Native / Flutter REST API</p>
                    </div>
                  </div>
                </div>

                {/* Feed */}
                <div ref={chatContainerRef} className="flex-1 p-4 overflow-y-auto space-y-3 bg-indigo-950">
                  {messages.mobile_app.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`max-w-[82%] px-4 py-2.5 rounded-2xl text-sm ${
                          msg.sender === "user"
                            ? "bg-purple-600 text-white rounded-tr-none"
                            : "bg-indigo-900 text-indigo-100 rounded-tl-none border border-indigo-800 shadow-md"
                        }`}
                      >
                        <p>{msg.text}</p>
                        {msg.sender === "bot" && msg.options && (
                          <div className="mt-2 pt-2 border-t border-indigo-800 flex flex-wrap gap-1.5">
                            {msg.options.map((opt, i) => (
                              <button
                                key={i}
                                onClick={() => handleSendMessage(opt)}
                                className="px-2.5 py-1 text-xs bg-purple-500/20 hover:bg-purple-500 text-purple-300 hover:text-white rounded-lg font-medium transition-all"
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input Bar */}
                <div className="bg-indigo-900 p-3 flex items-center gap-2 border-t border-indigo-800">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Mobile App prompt..."
                    className="flex-1 bg-indigo-950 text-white placeholder-indigo-400 px-4 py-2.5 rounded-full text-sm outline-none border border-indigo-700 focus:border-purple-500"
                  />
                  <button
                    onClick={() => handleSendMessage()}
                    className="bg-purple-600 text-white px-4 py-2.5 rounded-full font-bold text-xs hover:bg-purple-500 transition-colors"
                  >
                    Send
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: UNIFIED CROSS-PLATFORM INBOX */}
      {activeTab === "inbox" && (
        <div className="bg-[#0B1221] border border-white/10 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
          {/* Sessions List Column */}
          <div className="lg:col-span-4 border-r border-white/10 p-4 space-y-4">
            <h3 className="font-bold text-white text-base px-2 flex items-center gap-2">
              <Inbox size={18} className="text-[#FD741E]" /> Omnichannel Conversations
            </h3>

            <div className="space-y-2">
              {sessionsList.map((session) => (
                <div
                  key={session.id}
                  onClick={() => setSelectedInboxSession(session)}
                  className={`p-3.5 rounded-2xl cursor-pointer transition-all border ${
                    selectedInboxSession.id === session.id
                      ? "bg-white/10 border-[#FD741E]"
                      : "bg-white/5 border-transparent hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      {session.channel === "whatsapp" && <span className="w-2.5 h-2.5 rounded-full bg-[#25D366]"></span>}
                      {session.channel === "instagram" && <span className="w-2.5 h-2.5 rounded-full bg-pink-500"></span>}
                      {session.channel === "website" && <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>}
                      {session.channel === "mobile_app" && <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span>}

                      <h4 className="font-bold text-sm text-white">{session.name}</h4>
                    </div>
                    <span className="text-[11px] text-gray-400">{session.time}</span>
                  </div>

                  <p className="text-xs text-gray-400 mt-1 truncate">{session.lastMsg}</p>

                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/5 text-[10px]">
                    <span className="uppercase font-bold text-gray-500">{session.channel}</span>
                    {session.status === "agent_handoff" ? (
                      <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-400 font-bold rounded-full">
                        Human Handoff
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 bg-green-500/20 text-green-400 font-bold rounded-full">
                        AI Bot Active
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Chat & Human Takeover View */}
          <div className="lg:col-span-8 flex flex-col bg-[#080F1A]">
            {/* Header */}
            <div className="p-4 bg-[#0B1221] border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-white text-base">{selectedInboxSession.name}</h3>
                <p className="text-xs text-gray-400">Handle: {selectedInboxSession.handle} • Channel: {selectedInboxSession.channel.toUpperCase()}</p>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-green-500/10 text-green-400 text-xs font-bold rounded-full border border-green-500/20">
                  Session Live
                </span>
              </div>
            </div>

            {/* Message History */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              {inboxMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === "user" ? "items-start" : "items-end"}`}
                >
                  <div
                    className={`max-w-[75%] p-3.5 rounded-2xl text-sm ${
                      msg.sender === "user"
                        ? "bg-white/10 text-gray-100 rounded-tl-none border border-white/10"
                        : msg.sender === "agent"
                        ? "bg-[#FD741E] text-white rounded-tr-none shadow-lg"
                        : "bg-blue-600 text-white rounded-tr-none"
                    }`}
                  >
                    <div className="text-[10px] opacity-70 font-bold uppercase mb-1">
                      {msg.sender === "user" ? "Customer" : msg.sender === "agent" ? "Human Support Agent" : "AI Bot"}
                    </div>
                    <p className="whitespace-pre-line">{msg.text}</p>
                    <span className="text-[10px] opacity-70 block text-right mt-1">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Human Agent Takeover Action Bar */}
            <div className="p-4 bg-[#0B1221] border-t border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span className="flex items-center gap-1 text-yellow-400 font-bold">
                  <User size={14} /> Human Agent Reply Override
                </span>
                <span>Replies automatically route to customer's channel ({selectedInboxSession.channel})</span>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={agentInputText}
                  onChange={(e) => setAgentInputText(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendAgentReply()}
                  placeholder="Type an official human agent response..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none focus:border-[#FD741E]"
                />
                <button
                  onClick={handleSendAgentReply}
                  className="px-6 py-3 bg-[#FD741E] hover:bg-[#ff8433] text-white font-bold text-sm rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-[#FD741E]/20"
                >
                  <Send size={16} /> Send Agent Reply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: KNOWLEDGE BASE & BOT CONFIG */}
      {activeTab === "knowledge" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Bot Persona Settings */}
          <div className="lg:col-span-5 bg-[#0B1221] border border-white/10 rounded-3xl p-6 shadow-xl space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Bot size={20} className="text-[#FD741E]" /> Bot System Settings & Persona
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-2">Bot Display Name</label>
                <input
                  type="text"
                  value={botConfig.botName}
                  onChange={(e) => setBotConfig({ ...botConfig, botName: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#FD741E]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-2">Welcome Greeting Message</label>
                <textarea
                  rows={3}
                  value={botConfig.welcomeMessage}
                  onChange={(e) => setBotConfig({ ...botConfig, welcomeMessage: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white outline-none focus:border-[#FD741E]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-2">AI System Persona Prompt</label>
                <textarea
                  rows={4}
                  value={botConfig.systemPrompt}
                  onChange={(e) => setBotConfig({ ...botConfig, systemPrompt: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white outline-none focus:border-[#FD741E]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-2">Fallback Response</label>
                <textarea
                  rows={2}
                  value={botConfig.fallbackMessage}
                  onChange={(e) => setBotConfig({ ...botConfig, fallbackMessage: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white outline-none focus:border-[#FD741E]"
                />
              </div>

              <button
                onClick={() => alert("Bot Configuration saved successfully!")}
                className="w-full py-3.5 bg-[#FD741E] hover:bg-[#ff8433] text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-[#FD741E]/20"
              >
                Save Persona & Settings
              </button>
            </div>
          </div>

          {/* FAQ Knowledge Base Builder */}
          <div className="lg:col-span-7 bg-[#0B1221] border border-white/10 rounded-3xl p-6 shadow-xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Database size={20} className="text-[#FD741E]" /> Knowledge Base & Automated FAQs
              </h3>
              <button
                onClick={() => {
                  const newFaq = {
                    id: Date.now().toString(),
                    question: "New FAQ Question?",
                    answer: "Comprehensive answer details here.",
                    keywords: "keyword1, keyword2",
                  };
                  setBotConfig({ ...botConfig, faqs: [...botConfig.faqs, newFaq] });
                }}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-bold border border-white/10 flex items-center gap-1.5"
              >
                <Plus size={14} /> Add FAQ Item
              </button>
            </div>

            <div className="space-y-4">
              {botConfig.faqs.map((faq, index) => (
                <div key={faq.id || index} className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) => {
                        const updated = [...botConfig.faqs];
                        updated[index].question = e.target.value;
                        setBotConfig({ ...botConfig, faqs: updated });
                      }}
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white font-bold outline-none focus:border-[#FD741E]"
                    />
                    <button
                      onClick={() => {
                        const updated = botConfig.faqs.filter((_, i) => i !== index);
                        setBotConfig({ ...botConfig, faqs: updated });
                      }}
                      className="text-red-400 hover:text-red-300 p-2"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) => {
                      const updated = [...botConfig.faqs];
                      updated[index].answer = e.target.value;
                      setBotConfig({ ...botConfig, faqs: updated });
                    }}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-gray-300 outline-none focus:border-[#FD741E]"
                  />

                  <div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase">Trigger Keywords (comma separated):</span>
                    <input
                      type="text"
                      value={faq.keywords}
                      onChange={(e) => {
                        const updated = [...botConfig.faqs];
                        updated[index].keywords = e.target.value;
                        setBotConfig({ ...botConfig, faqs: updated });
                      }}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-gray-300 outline-none focus:border-[#FD741E] mt-1"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: INTEGRATION & API HUB */}
      {activeTab === "integrations" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* WhatsApp Integration Card */}
            <div className="bg-[#0B1221] border border-white/10 rounded-3xl p-6 shadow-xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#25D366] flex items-center justify-center text-white font-bold">
                  <PhoneCall size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">WhatsApp Business Cloud API</h3>
                  <p className="text-xs text-gray-400">Meta WhatsApp Cloud Endpoint Setup</p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div>
                  <span className="text-xs text-gray-400 font-bold uppercase">Webhook Callback URL:</span>
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="text"
                      readOnly
                      value={`${CHATBOT_API_BASE}/chatbot/webhook/whatsapp`}
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-green-400 font-mono"
                    />
                    <button
                      onClick={() => copyToClipboard(`${CHATBOT_API_BASE}/chatbot/webhook/whatsapp`)}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-xl text-white text-xs font-bold"
                    >
                      <Copy size={16} />
                    </button>
                  </div>
                </div>

                <div>
                  <span className="text-xs text-gray-400 font-bold uppercase">Verify Token:</span>
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="text"
                      readOnly
                      value="cfs_omnichannel_verify_token_2026"
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono"
                    />
                    <button
                      onClick={() => copyToClipboard("cfs_omnichannel_verify_token_2026")}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-xl text-white text-xs font-bold"
                    >
                      <Copy size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Instagram Integration Card */}
            <div className="bg-[#0B1221] border border-white/10 rounded-3xl p-6 shadow-xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 flex items-center justify-center text-white font-bold">
                  <Instagram size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Instagram Direct Messaging</h3>
                  <p className="text-xs text-gray-400">Meta Graph API Callback Setup</p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div>
                  <span className="text-xs text-gray-400 font-bold uppercase">Webhook Callback URL:</span>
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="text"
                      readOnly
                      value={`${CHATBOT_API_BASE}/chatbot/webhook/instagram`}
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-pink-400 font-mono"
                    />
                    <button
                      onClick={() => copyToClipboard(`${CHATBOT_API_BASE}/chatbot/webhook/instagram`)}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-xl text-white text-xs font-bold"
                    >
                      <Copy size={16} />
                    </button>
                  </div>
                </div>

                <div>
                  <span className="text-xs text-gray-400 font-bold uppercase">Verify Token:</span>
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="text"
                      readOnly
                      value="cfs_omnichannel_verify_token_2026"
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono"
                    />
                    <button
                      onClick={() => copyToClipboard("cfs_omnichannel_verify_token_2026")}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-xl text-white text-xs font-bold"
                    >
                      <Copy size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Website Embed Code Section */}
          <div className="bg-[#0B1221] border border-white/10 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center text-white font-bold">
                  <Globe size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Website Floating Chat Widget</h3>
                  <p className="text-xs text-gray-400">Paste this script before the closing &lt;/body&gt; tag on any website</p>
                </div>
              </div>

              <button
                onClick={() =>
                  copyToClipboard(
                    `<script src="${CHATBOT_SITE_URL}/chatbot-widget.js" data-api-url="${CHATBOT_API_BASE}/chatbot" data-bot-name="Aura AI Assistant"></script>`
                  )
                }
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center gap-2"
              >
                <Copy size={14} /> Copy Embed Code
              </button>
            </div>

            <pre className="bg-slate-950 p-4 rounded-2xl text-xs font-mono text-blue-300 overflow-x-auto border border-white/10">
              {`<script\n  src="${CHATBOT_SITE_URL}/chatbot-widget.js"\n  data-api-url="${CHATBOT_API_BASE}/chatbot"\n  data-bot-name="Aura AI Assistant"\n  data-color="#3B82F6"\n></script>`}
            </pre>
          </div>

          {/* Application UI Mobile REST API Snippets */}
          <div className="bg-[#0B1221] border border-white/10 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white font-bold">
                  <Smartphone size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Mobile Application REST API SDK</h3>
                  <p className="text-xs text-gray-400">Integrate chat capability into native mobile apps</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedMobileTech("react_native")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    selectedMobileTech === "react_native" ? "bg-purple-600 text-white" : "bg-white/5 text-gray-400"
                  }`}
                >
                  React Native
                </button>
                <button
                  onClick={() => setSelectedMobileTech("flutter")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    selectedMobileTech === "flutter" ? "bg-purple-600 text-white" : "bg-white/5 text-gray-400"
                  }`}
                >
                  Flutter / Dart
                </button>
                <button
                  onClick={() => setSelectedMobileTech("curl")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    selectedMobileTech === "curl" ? "bg-purple-600 text-white" : "bg-white/5 text-gray-400"
                  }`}
                >
                  cURL / JSON
                </button>
              </div>
            </div>

            <pre className="bg-slate-950 p-4 rounded-2xl text-xs font-mono text-purple-300 overflow-x-auto border border-white/10">
              {selectedMobileTech === "react_native" &&
                `// React Native Messaging Request
const sendMessageToChatbot = async (userText) => {
  const response = await fetch('${CHATBOT_API_BASE}/chatbot/message', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      channel: 'mobile_app',
      sessionId: 'user_app_9912',
      message: userText,
    }),
  });
  const data = await response.json();
  console.log('Bot Response:', data.botMessage.content);
};`}

              {selectedMobileTech === "flutter" &&
                `// Flutter Dart HTTP Request
import 'package:http/http.dart' as http;
import 'dart:convert';

Future<void> sendChatMessage(String text) async {
  final response = await http.post(
    Uri.parse('${CHATBOT_API_BASE}/chatbot/message'),
    headers: {'Content-Type': 'application/json'},
    body: jsonEncode({
      'channel': 'mobile_app',
      'sessionId': 'user_flutter_102',
      'message': text,
    }),
  );
  final data = jsonDecode(response.body);
  print(data['botMessage']['content']);
}`}

              {selectedMobileTech === "curl" &&
                `curl -X POST ${CHATBOT_API_BASE}/chatbot/message \\
  -H "Content-Type: application/json" \\
  -d '{
    "channel": "mobile_app",
    "sessionId": "session_test_123",
    "message": "What services do you offer?"
  }'`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

function BadgeCheck() {
  return <span className="w-3.5 h-3.5 bg-[#25D366] text-black rounded-full flex items-center justify-center text-[9px] font-black">✓</span>;
}
