import { Phone } from 'lucide-react'

export default function Header() {
  return (
    <header className="h-14 flex-shrink-0 flex items-center justify-between px-8 border-b border-white/5 bg-[#0F1117]/80 backdrop-blur-sm z-10">
      <div className="flex items-center gap-3">
        <span className="text-white/80 font-semibold text-sm tracking-wide">AI Agent Rollout Plan</span>
        <span className="text-white/20 text-xs">—</span>
        <span className="text-white/30 text-xs">Confidential proposal</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#1A1F2E] border border-white/5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-white/50 text-xs">Your Company</span>
          <span className="text-white/20 text-xs">·</span>
          <span className="text-white/50 text-xs">QLD, Australia</span>
        </div>

        <a
          href="mailto:sean@neuralytic.tech?subject=AI%20Agent%20Rollout%20-%20Book%20a%20Call"
          className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-[#E8500A] hover:bg-[#FF6B2B] text-white text-xs font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-[#E8500A]/20"
        >
          <Phone size={12} />
          Book a call ↗
        </a>
      </div>
    </header>
  )
}
