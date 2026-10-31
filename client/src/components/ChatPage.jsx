import { useEffect, useRef } from "react";
import socket from "../socket/socket";
import { ArrowRight, ArrowUp, ShieldCheck, Wifi } from "lucide-react";

function ChatPage({
  strangerName,
  messages,
  message,
  handleSend,
  isTyping,
  handleTyping,
  handleNextStranger,
}) {
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // Scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isTyping]);

  // Send message using Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (message.trim()) handleSend();
    }
  };

  // Automatically resize textarea
  const handleInput = (e) => {
    handleTyping(e);

    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
  };

  const isMine = (msg) => msg.senderId === socket.id;

  return (
    <main className="h-[100dvh] w-full bg-[#0e1621] text-[#e9edef] flex items-center justify-center sm:p-3 lg:p-5 font-sans">
      {/* Main chat window */}
      <section className="w-full h-full sm:max-w-5xl sm:rounded-xl overflow-hidden bg-[#17212b] flex flex-col border border-white/[0.04]">
        {/* HEADER */}
        <header className="h-[68px] shrink-0 flex items-center justify-between px-3 sm:px-5 border-b border-white/[0.06] bg-[#17212b]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#6558d3] flex items-center justify-center shrink-0 text-lg font-bold">
              B
            </div>

            <div className="min-w-0">
              <h1 className="font-semibold text-[16px] tracking-tight">
                bhasad
              </h1>
              <p className="text-[11px] text-[#8b98a5]">Anonymous chat</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden sm:flex items-center gap-2 text-xs text-[#8b98a5]">
              <Wifi size={15} className="text-emerald-400" />
              Connected
            </div>

            <button
              onClick={handleNextStranger}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-[#6558d3] hover:bg-[#7669e5] active:scale-[0.98] text-white text-sm font-medium transition"
            >
              <span>Next</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </header>

        {/* STRANGER INFO */}
        <div className="h-[66px] shrink-0 flex items-center gap-3 px-4 sm:px-6 border-b border-white/[0.05]">
          <div className="relative shrink-0">
            <div className="w-10 h-10 rounded-full bg-[#34485b] flex items-center justify-center text-sm font-semibold text-[#d5e5f3]">
              {(strangerName || "S").charAt(0).toUpperCase()}
            </div>

            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#17212b]" />
          </div>

          <div className="min-w-0">
            <h2 className="text-sm font-medium truncate">
              {strangerName || "Anonymous"}
            </h2>
            <p className="text-xs text-[#8b98a5] mt-0.5">Stranger · Online</p>
          </div>

          <div className="ml-auto flex items-center gap-2 text-[#8b98a5]">
            <ShieldCheck size={17} />
            <span className="hidden sm:inline text-xs">Anonymous</span>
          </div>
        </div>

        {/* MESSAGE BODY */}
        <div className="flex-1 min-h-0 overflow-y-auto px-3 sm:px-8 py-5 bg-[#0e1621]">
          <div className="max-w-3xl mx-auto flex flex-col gap-3">
            {/* Conversation start */}
            <div className="flex justify-center mb-3">
              <span className="text-[11px] text-[#a5b2c0] bg-[#182533] px-3 py-1.5 rounded-lg">
                You are now connected. Say hello!
              </span>
            </div>

            {messages.map((msg, index) => {
              const mine = isMine(msg);

              return (
                <div
                  key={msg.id || index}
                  className={`flex w-full ${
                    mine ? "justify-end" : "justify-start"
                  }`}
                >
                  {!mine && (
                    <div className="w-7 h-7 rounded-full bg-[#34485b] shrink-0 flex items-center justify-center text-[11px] font-semibold mr-2 mt-1">
                      {(strangerName || "S").charAt(0).toUpperCase()}
                    </div>
                  )}

                  <div
                    className={`relative max-w-[85%] sm:max-w-[70%] px-3.5 py-2.5 text-[14px] leading-relaxed whitespace-pre-wrap break-words shadow-sm ${
                      mine
                        ? "bg-[#6558d3] text-white rounded-2xl rounded-br-sm"
                        : "bg-[#202e3b] text-[#e9edef] rounded-2xl rounded-bl-sm"
                    }`}
                  >
                    {msg.message}
                  </div>
                </div>
              );
            })}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#34485b] flex items-center justify-center text-[11px]">
                  {(strangerName || "S").charAt(0).toUpperCase()}
                </div>

                <div className="bg-[#202e3b] px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#a5b2c0] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#a5b2c0] animate-bounce [animation-delay:150ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#a5b2c0] animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* MESSAGE INPUT */}
        <footer className="shrink-0 bg-[#17212b] px-3 sm:px-6 py-3 border-t border-white/[0.05]">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-end gap-2 bg-[#202e3b] rounded-xl px-3 py-2 focus-within:ring-1 focus-within:ring-[#6558d3] transition">
              <textarea
                ref={textareaRef}
                value={message}
                onChange={handleInput}
                onKeyDown={handleKeyDown}
                placeholder="Message..."
                rows={1}
                aria-label="Write a message"
                className="flex-1 min-w-0 resize-none bg-transparent text-sm text-[#e9edef] placeholder:text-[#82909e] outline-none py-2.5 max-h-[120px] leading-5"
              />

              <button
                type="button"
                disabled={!message.trim()}
                onClick={handleSend}
                aria-label="Send message"
                className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center bg-[#6558d3] hover:bg-[#7669e5] disabled:bg-[#344252] disabled:text-[#82909e] text-white transition active:scale-95"
              >
                <ArrowUp size={20} strokeWidth={2.5} />
              </button>
            </div>

            <div className="hidden sm:flex justify-center mt-2">
              <p className="text-[10px] text-[#718091]">
                Enter to send · Shift + Enter for new line
              </p>
            </div>
          </div>
        </footer>
      </section>
    </main>
  );
}

export default ChatPage;
