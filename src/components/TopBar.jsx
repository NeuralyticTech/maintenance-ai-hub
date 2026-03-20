import { Phone, FileText } from 'lucide-react'

// Shark logo SVG — simplified shark-in-droplet matching their branding
function SharkLogo() {
  return (
    <svg width="30" height="36" viewBox="0 0 60 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Water drop */}
      <path d="M30 2 C30 2 4 32 4 50 C4 63 16 70 30 70 C44 70 56 63 56 50 C56 32 30 2 30 2Z" fill="#1B6CB2"/>
      {/* Shark fin */}
      <path d="M20 48 L26 28 L32 48Z" fill="white" opacity="0.95"/>
      {/* Shark body */}
      <path d="M22 50 C28 44 40 46 43 52 C38 56 26 56 22 50Z" fill="white" opacity="0.95"/>
      {/* Shark eye */}
      <circle cx="36" cy="44" r="1.5" fill="#1B6CB2"/>
    </svg>
  )
}

export default function TopBar({ rolloutOpen, onToggleRollout }) {
  return (
    <header className="fixed top-0 left-0 right-0 h-14 z-50 flex items-center justify-between px-4"
      style={{ background: 'rgba(10,14,20,0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>

      {/* Left — Logo + brand */}
      <div className="flex items-center gap-3">
        <SharkLogo />
        <div>
          <div className="flex items-center gap-2">
            <span className="text-white font-black text-base tracking-tight leading-none" style={{ fontStyle: 'italic' }}>SHARK</span>
            <span className="text-[#1B6CB2] font-bold text-[11px] tracking-widest uppercase leading-none mt-0.5">PLUMBING</span>
          </div>
          <div className="text-white/30 text-[9px] tracking-widest uppercase mt-0.5">AI Agent Rollout Proposal</div>
        </div>
      </div>

      {/* Centre — live ticker */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/8 text-xs text-white/40"
          style={{ background: 'rgba(27,108,178,0.08)' }}>
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Live — Gold Coast ops</span>
        </div>
      </div>

      {/* Right — actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleRollout}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 border ${
            rolloutOpen
              ? 'bg-[#1B6CB2] text-white border-[#1B6CB2]'
              : 'bg-[#1B6CB2]/10 text-[#2589D4] border-[#1B6CB2]/30 hover:bg-[#1B6CB2]/20'
          }`}
        >
          <FileText size={12} />
          Rollout Plan
        </button>
        <a
          href="mailto:sean@neuralytic.tech?subject=AI%20Agent%20Rollout%20-%20Book%20a%20Call"
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1B6CB2] hover:bg-[#2589D4] text-white text-xs font-semibold transition-all duration-200"
        >
          <Phone size={12} />
          Book a call ↗
        </a>
      </div>
    </header>
  )
}
