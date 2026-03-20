import { X } from 'lucide-react'

export default function ContentPanel({ children, offsetLeft, onClose, title, num }) {
  return (
    <div
      className="fixed top-14 bottom-0 z-30 panel-left flex flex-col"
      style={{
        left: offsetLeft,
        width: 480,
        background: 'rgba(10,14,20,0.94)',
        backdropFilter: 'blur(20px)',
        borderRight: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      {/* Panel header */}
      <div className="flex items-center justify-between px-5 py-3.5 flex-shrink-0 border-b border-white/5">
        <div className="flex items-center gap-2.5">
          <span className="text-[#1B6CB2] text-xs font-mono font-bold">{num}</span>
          <span className="text-white font-semibold text-sm">{title}</span>
        </div>
        <button
          onClick={onClose}
          className="w-7 h-7 rounded-lg flex items-center justify-center text-white/30 hover:text-white/70 hover:bg-white/5 transition-all"
        >
          <X size={14} />
        </button>
      </div>

      {/* Panel content */}
      <div className="flex-1 overflow-y-auto custom-scroll px-5 py-5 section-enter">
        {children}
      </div>
    </div>
  )
}
