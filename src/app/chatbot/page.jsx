"use client";
import { useState, useRef, useEffect } from "react";
import { Send, X, MessageCircle, Sparkles } from "lucide-react";

export default function ChatBot() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showBlimp, setShowBlimp] = useState(true);
  const scrollRef = useRef(null);

  useEffect(() => {
    setMessages([
      {
        role: "ai",
        text: "Hello! I'm Softzen IT's AI assistant. I'm here to help answer your questions and provide support. How can I assist you today?",
      },
    ]);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userText = input;
    setInput("");
    setLoading(true);
    setMessages((prev) => [...prev, { role: "user", text: userText }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userText }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.text || "API error");
      }

      setMessages((prev) => [...prev, { role: "ai", text: data.text }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "I apologize, but I'm experiencing technical difficulties. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!isOpen && (
        <div className="fixed bottom-32 right-5 z-[999] flex flex-col items-end gap-3">
          {showBlimp && (
            <div className="bg-slate-800 text-white text-sm px-4 py-2.5 rounded-lg shadow-lg animate-bounce backdrop-blur-sm border border-slate-700">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Need help? Chat with us</span>
              </div>
            </div>
          )}

          <button
            onClick={() => {
              setIsOpen(true);
              setShowBlimp(false);
            }}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-600 via-indigo-700 to-cyan-600 text-white flex items-center justify-center shadow-2xl hover:shadow-indigo-500/50 transition-all duration-300 hover:scale-105 group"
          >
            <MessageCircle className="w-8 h-8 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      )}

      {isOpen && (
        <div className="fixed bottom-16 right-6 z-[999] w-80 h-[480px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200">
          <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-cyan-600 p-2 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-base">
                  Softzen AI Assistant
                </h3>
                <p className="text-indigo-100 text-xs">Always here to help</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/10 rounded-lg p-1.5 transition-colors bg-white/20"
            >
              <X className="text-white w-5 h-5" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 p-4 space-y-3 overflow-y-auto bg-gradient-to-b from-slate-50 to-white"
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "ai" && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-100 to-cyan-100 flex items-center justify-center mr-2 flex-shrink-0 mt-1">
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                  </div>
                )}
                <div
                  className={`px-4 py-2 rounded-2xl max-w-[70%] text-sm leading-relaxed break-words ${
                    msg.role === "user"
                      ? "bg-indigo-600 text-white shadow-md"
                      : "bg-white border border-gray-200 text-gray-800 shadow-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-gray-500">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-100 to-cyan-100 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                </div>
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
            )}
          </div>

          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex gap-2 items-center">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                className="flex-1 h-12 px-4 rounded-2xl bg-gray-50 text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder-gray-400 transition-all"
                placeholder="Type your message..."
                disabled={loading}
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-indigo-700 text-white rounded-2xl flex items-center justify-center hover:shadow-lg hover:shadow-indigo-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
