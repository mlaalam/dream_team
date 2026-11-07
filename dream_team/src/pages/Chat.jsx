import React, { useState, useRef, useEffect } from "react";

export default function Chat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Hello! Welcome to Maarrach LLC. How can we help you today?",
      time: "10:00 AM",
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);



  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: userText,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    if (window.MaarrachBot && typeof window.MaarrachBot.sendMessage === "function") {
      try {
        const responseText = await window.MaarrachBot.sendMessage(userText);
        const botResponse = {
          id: Date.now() + 1,
          sender: "bot",
          text: responseText || "Thanks for reaching out!",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, botResponse]);
      } catch (error) {
        console.error("Error communicating with Maarrach Bot script:", error);
      }
    } else {
  
      setTimeout(() => {
        const botResponse = {
          id: Date.now() + 1,
          sender: "bot",
          text: "Thanks for reaching out! Our team will get back to you shortly.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, botResponse]);
      }, 1000);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Floating Action Button (FAB) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 bg-[#D5EF69] text-[#0A0C10] font-bold px-5 py-3.5 rounded-full shadow-2xl hover:bg-white hover:scale-105 transition-all duration-300 cursor-pointer"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          <span className="text-sm">Chat with us</span>
        </button>
      )}

      {/* Chat Modal / Window */}
      {isOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-0 sm:right-0 sm:mb-4 sm:mr-4 w-full h-full sm:w-[380px] sm:h-[540px] bg-[#0A0C10] border border-gray-800 sm:rounded-3xl shadow-2xl flex flex-col justify-between overflow-hidden animate-fadeIn">
          
          {/* Header */}
          <div className="bg-[#11161B] border-b border-gray-800 p-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-[#D5EF69] text-[#0A0C10] font-black flex items-center justify-center text-sm">
                  M
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#11161B] rounded-full"></span>
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">Maarrach Support</h4>
                <p className="text-xs text-gray-400">Online • Typically replies instantly</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-gray-800/60 transition-colors cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-800">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-[#D5EF69] text-[#0A0C10] font-medium rounded-br-none"
                      : "bg-[#161C23] text-gray-200 border border-gray-800 rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-gray-500 mt-1 px-1">{msg.time}</span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 bg-[#11161B] border-t border-gray-800 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Write a message..."
              className="flex-1 bg-[#0A0C10] border border-gray-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#D5EF69] transition-colors"
            />

            <button
              type="submit"
              disabled={!input.trim()}
              className={`p-2.5 rounded-xl flex items-center justify-center transition-all ${
                input.trim()
                  ? "bg-[#D5EF69] text-[#0A0C10] hover:bg-white cursor-pointer"
                  : "bg-gray-800 text-gray-600 cursor-not-allowed"
              }`}
            >
              <svg className="w-5 h-5 rotate-90" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </form>

        </div>
      )}
    </div>
  );
}