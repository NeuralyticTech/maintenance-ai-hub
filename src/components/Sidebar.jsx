import { Map } from 'lucide-react'

export default function Sidebar({ sections, active, onSelect, onMapOpen }) {
  return (
    <aside className="w-60 flex-shrink-0 h-screen flex flex-col bg-[#1A1F2E] border-r border-white/5 z-10">
      {/* Logo / Brand */}
      <div className="px-5 py-6 border-b border-white/5">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded-lg bg-[#E8500A] flex items-center justify-center flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
            </svg>
          </div>
          <div>
            <div className="text-white font-semibold text-sm leading-tight">Your Company</div>
            <div className="text-[#E8500A] text-xs font-medium">AI Agent Rollout</div>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-emerald-400/80 text-xs">Active proposal</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <p className="px-2 mb-3 text-white/30 text-[10px] uppercase tracking-widest font-medium">Sections</p>
        {sections.map((s) => {
          const isActive = active === s.id
          return (
            <button
              key={s.id}
              onClick={() => onSelect(s.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-3 transition-all duration-200 group ${
                isActive
                  ? 'bg-[#E8500A]/15 text-white'
                  : 'text-white/50 hover:text-white/80 hover:bg-white/5'
              }`}
            >
              <span className={`text-xs font-mono font-medium transition-colors ${
                isActive ? 'text-[#E8500A]' : 'text-white/25 group-hover:text-white/40'
              }`}>
                {s.num}
              </span>
              <span className="text-sm font-medium">{s.label}</span>
              {isActive && (
                <div className="ml-auto w-1 h-4 rounded-full bg-[#E8500A]" />
              )}
            </button>
          )
        })}
      </nav>

      {/* Live Map Button */}
      <div className="px-3 pb-4">
        <div className="border-t border-white/5 pt-4 mb-3">
          <p className="px-2 mb-3 text-white/30 text-[10px] uppercase tracking-widest font-medium">Live Demo</p>
          <button
            onClick={onMapOpen}
            className="w-full px-3 py-2.5 rounded-lg bg-[#E8500A]/10 border border-[#E8500A]/20 text-[#E8500A] hover:bg-[#E8500A]/20 transition-all duration-200 flex items-center gap-2.5 group"
          >
            <Map size={14} />
            <span className="text-sm font-medium">Live Ops Map</span>
            <div className="ml-auto flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-[#E8500A] animate-pulse" />
            </div>
          </button>
        </div>
      </div>

      {/* Footer stats */}
      <div className="px-5 py-4 border-t border-white/5">
        <div className="grid grid-cols-2 gap-3">
          <div className="text-center">
            <div className="text-[#E8500A] font-bold text-lg leading-none">150+</div>
            <div className="text-white/40 text-[10px] mt-1">PM agencies</div>
          </div>
          <div className="text-center">
            <div className="text-[#E8500A] font-bold text-lg leading-none">50k+</div>
            <div className="text-white/40 text-[10px] mt-1">jobs done</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
