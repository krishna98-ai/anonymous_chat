import { MessageCircle, ArrowRight, Users, ShieldCheck } from "lucide-react";

function StrangerLeft({ onFindNew }) {
  return (
    <main className="min-h-[100dvh] bg-[#0e1621] text-[#e9edef] flex flex-col font-sans">
      {/* Navbar */}
      <nav className="h-[68px] shrink-0 px-5 sm:px-10 flex items-center justify-between border-b border-white/[0.06] bg-[#17212b]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#6558d3] flex items-center justify-center">
            <MessageCircle size={19} />
          </div>

          <span className="text-xl font-bold tracking-tight">
            bhasad<span className="text-[#8274eb]">.</span>
          </span>
        </div>

        <span className="text-xs text-[#8b98a5]">Conversation ended</span>
      </nav>

      {/* Main content */}
      <section className="flex-1 flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-[440px] text-center">
          {/* Icon */}
          <div className="w-16 h-16 mx-auto mb-7 rounded-2xl bg-[#202e3b] border border-white/[0.06] flex items-center justify-center">
            <MessageCircle size={29} className="text-[#a394ff]" />
          </div>

          {/* Heading */}
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Chat has ended
          </h1>

          <p className="text-sm text-[#8b98a5] leading-relaxed mt-3 max-w-sm mx-auto">
            The other person has disconnected. No worries, there's always
            someone new to meet.
          </p>

          {/* Information */}
          <div className="mt-8 bg-[#17212b] border border-white/[0.07] rounded-2xl p-5 text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#202e3b] flex items-center justify-center">
                <Users size={19} className="text-[#a394ff]" />
              </div>

              <div>
                <p className="text-sm font-medium">Meet someone new</p>
                <p className="text-xs text-[#8b98a5] mt-1">
                  Start a fresh anonymous conversation
                </p>
              </div>
            </div>

            <div className="h-px bg-white/[0.06] my-4" />

            <div className="flex items-center gap-3 text-xs text-[#8b98a5]">
              <ShieldCheck size={17} className="text-[#a394ff]" />
              No account needed. Just choose a nickname.
            </div>
          </div>

          {/* Action */}
          <button
            onClick={onFindNew}
            className="w-full mt-5 h-12 rounded-xl bg-[#6558d3] hover:bg-[#7669e5] text-white font-semibold text-sm flex items-center justify-center gap-2 transition active:scale-[0.99]"
          >
            Find a new stranger
            <ArrowRight size={17} />
          </button>

          <p className="text-[11px] text-[#647386] mt-5">
            Every stranger is a new conversation.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-5 px-5 text-center border-t border-white/[0.05]">
        <p className="text-[11px] text-[#647386]">
          bhasad. · Just strangers, having conversations.
        </p>
      </footer>
    </main>
  );
}

export default StrangerLeft;
