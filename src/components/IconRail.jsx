import { ChevronRight, ChevronLeft } from 'lucide-react'

// Icons for each section
function NetworkIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/>
      <path d="M12 7v4M12 11l-5.5 6M12 11l5.5 6"/>
    </svg>
  )
}
function FlowIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="6" height="4" rx="1"/><rect x="16" y="10" width="6" height="4" rx="1"/>
      <rect x="2" y="17" width="6" height="4" rx="1"/>
      <path d="M8 5h3a3 3 0 0 1 3 3v3M14 19h-3a3 3 0 0 1-3-3v-2"/>
    </svg>
  )
}
function LoopIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/>
      <path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>
    </svg>
  )
}
function LayersIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>
    </svg>
  )
}

const ICON_MAP = {
  network: NetworkIcon,
  flow:    FlowIcon,
  loop:    LoopIcon,
  layers:  LayersIcon,
}

export default function IconRail({ sections, active, expanded, onToggleExpand, onSelect }) {
  const w = expanded ? 200 : 56

  return (
    <aside
      className="fixed top-14 left-0 bottom-0 z-40 flex flex-col transition-all duration-300"
      style={{
        width: w,
        background: 'rgba(10,14,20,0.88)',
        backdropFilter: 'blur(16px)',
        borderRight: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Collapse toggle */}
      <button
        onClick={onToggleExpand}
        className="flex items-center justify-center h-10 w-full border-b border-white/5 text-white/30 hover:text-white/70 transition-colors hover:bg-white/5"
      >
        {expanded ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>

      {/* Nav items */}
      <nav className="flex-1 py-3 space-y-1 px-2">
        {expanded && (
          <p className="px-2 mb-2 text-white/20 text-[9px] uppercase tracking-widest font-medium">Sections</p>
        )}
        {sections.map((s) => {
          const Icon = ICON_MAP[s.icon] || LayersIcon
          const isActive = active === s.id
          return (
            <button
              key={s.id}
              onClick={() => onSelect(s.id)}
              title={!expanded ? s.label : undefined}
              className={`w-full flex items-center gap-3 rounded-lg transition-all duration-200 group
                ${expanded ? 'px-3 py-2.5' : 'px-0 py-2.5 justify-center'}
                ${isActive
                  ? 'bg-[#1B6CB2]/20 text-white'
                  : 'text-white/40 hover:text-white/80 hover:bg-white/5'
                }`}
            >
              <span className={`flex-shrink-0 transition-colors ${isActive ? 'text-[#2589D4]' : 'text-white/30 group-hover:text-white/60'}`}>
                <Icon size={16} />
              </span>
              {expanded && (
                <>
                  <span className="text-[11px] font-mono text-white/25 flex-shrink-0">{s.num}</span>
                  <span className="text-xs font-medium truncate">{s.label}</span>
                  {isActive && <div className="ml-auto w-1 h-3 rounded-full bg-[#1B6CB2] flex-shrink-0" />}
                </>
              )}
              {!expanded && isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r bg-[#1B6CB2]" />
              )}
            </button>
          )
        })}
      </nav>

      {/* Bottom stats */}
      <div className="px-2 py-4 border-t border-white/5">
        {expanded ? (
          <div className="grid grid-cols-2 gap-2 text-center">
            <div>
              <div className="text-[#2589D4] font-bold text-base leading-none">150+</div>
              <div className="text-white/30 text-[9px] mt-1">PM agencies</div>
            </div>
            <div>
              <div className="text-[#2589D4] font-bold text-base leading-none">50k+</div>
              <div className="text-white/30 text-[9px] mt-1">jobs done</div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1">
            <div className="text-[#2589D4] font-bold text-sm leading-none">50k</div>
            <div className="text-white/20 text-[8px]">jobs</div>
          </div>
        )}
      </div>
    </aside>
  )
}
