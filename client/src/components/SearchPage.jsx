import { useEffect, useState } from "react";
import { MessageCircle, Search, Users, ShieldCheck, Wifi } from "lucide-react";

function SearchPage() {
  const [dots, setDots] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev + 1) % 4);
    }, 500);

    return () => clearInterval(interval);
  }, []);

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

        <div className="flex items-center gap-2 text-xs text-[#8b98a5]">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          Waiting for match
        </div>
      </nav>

      {/* Search content */}
      <section className="flex-1 flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-[460px] text-center">
          {/* Search animation */}
          <div className="relative w-28 h-28 mx-auto mb-8 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-[#6558d3]/20 animate-ping [animation-duration:2.5s]" />

            <div className="absolute inset-3 rounded-full border border-[#6558d3]/30" />

            <div className="w-16 h-16 rounded-full bg-[#202e3b] border border-white/[0.06] flex items-center justify-center relative z-10">
              <Search size={29} className="text-[#a394ff]" />
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Finding someone to talk to
            <span className="text-[#a394ff]">{".".repeat(dots)}</span>
          </h1>

          <p className="mt-3 text-sm text-[#8b98a5] leading-relaxed max-w-sm mx-auto">
            Looking for another person who's ready for a conversation. Hang
            tight.
          </p>

          {/* Status panel */}
          <div className="mt-9 bg-[#17212b] border border-white/[0.07] rounded-2xl p-5 text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#202e3b] flex items-center justify-center">
                <Users size={19} className="text-[#a394ff]" />
              </div>

              <div className="flex-1">
                <p className="text-sm font-medium">Searching for a stranger</p>
                <p className="text-xs text-[#8b98a5] mt-1">
                  Matching you with someone available
                </p>
              </div>

              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            <div className="h-px bg-white/[0.06] my-4" />

            <div className="flex items-center gap-3 text-xs text-[#8b98a5]">
              <ShieldCheck size={16} className="text-[#a394ff]" />
              Your identity stays anonymous
            </div>

            <div className="flex items-center gap-3 text-xs text-[#8b98a5] mt-3">
              <Wifi size={16} className="text-[#a394ff]" />
              Waiting for a live connection
            </div>
          </div>

          <p className="text-xs text-[#647386] mt-6">
            This can take a few moments. Keep this page open.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-5 px-5 text-center border-t border-white/[0.05]">
        <p className="text-[11px] text-[#647386]">
          bhasad. · Good conversations start with strangers.
        </p>
      </footer>
    </main>
  );
}

export default SearchPage;
