
import {
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";

export default function LandingPage({ name, setName, joinQueue }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) joinQueue();
  };

  return (
    <main className="min-h-screen bg-[#0e1621] text-[#e9edef]">
      {/* Header */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6558d3]">
            <MessageCircle size={22} />
          </div>
          <span className="text-2xl font-bold tracking-tight">
            bhasad<span className="text-[#a99cff]">.</span>
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-400">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          Anonymous chat
        </div>
      </header>

      {/* Main */}
      <section className="mx-auto flex min-h-[75vh] max-w-6xl flex-col items-center justify-center px-5 py-12 text-center">
        <div className="mb-6 rounded-full border border-[#6558d3]/30 bg-[#6558d3]/10 px-4 py-2 text-sm text-[#b9afff]">
          <Zap size={14} className="mr-2 inline" />
          Your next conversation is one click away
        </div>

        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
          Random people.
          <span className="block text-[#a99cff]">
            Real conversations.
          </span>
        </h1>

        <p className="mt-5 max-w-xl text-base leading-7 text-gray-400 sm:text-lg">
          Meet strangers, share thoughts, and have conversations
          without the pressure of creating an account.
        </p>

        {/* Join Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 w-full max-w-md rounded-2xl border border-[#2b3947] bg-[#17212b] p-5 text-left shadow-xl"
        >
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Choose your nickname
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="What should we call you?"
            maxLength={25}
            className="w-full rounded-xl border border-[#344454] bg-[#0e1621] px-4 py-3 text-white outline-none transition focus:border-[#8274ed]"
          />

          <button
            type="submit"
            disabled={!name.trim()}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#6558d3] px-5 py-3.5 font-semibold text-white transition hover:bg-[#7669e5] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Find someone to chat
            <ArrowRight size={18} />
          </button>

          <p className="mt-3 text-center text-xs text-gray-500">
            No account needed. Just a nickname.
          </p>
        </form>

        {/* Features */}
        <div className="mt-12 grid w-full max-w-xl grid-cols-3 gap-5">
          <div className="flex flex-col items-center gap-2">
            <ShieldCheck className="text-[#a99cff]" size={23} />
            <span className="text-sm font-medium">No signup</span>
            <span className="text-xs text-gray-500">Quick access</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Users className="text-[#a99cff]" size={23} />
            <span className="text-sm font-medium">Meet people</span>
            <span className="text-xs text-gray-500">Random matching</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <MessageCircle className="text-[#a99cff]" size={23} />
            <span className="text-sm font-medium">Start chatting</span>
            <span className="text-xs text-gray-500">One click away</span>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#263442] px-5 py-5 text-center text-xs text-gray-500">
        Be respectful. Don't share sensitive personal information.
        <div className="mt-2">© Bhasad</div>
      </footer>
    </main>
  );
}
