import { useEffect, useRef, useState } from 'react'

const LOOPS = [
  {
    num: '01',
    title: 'Immediate Loop',
    period: 'Same day',
    color: 'from-blue-500/10 to-transparent',
    border: 'border-blue-500/20',
    accent: 'bg-blue-400',
    accentText: 'text-blue-400',
    dotColor: '#60a5fa',
    nodes: [
      { label: 'Tenant Survey', sub: 'SMS · 3 questions' },
      { label: 'PM Confirmation', sub: 'Job closed?' },
      { label: 'Feedback Agent', sub: 'Score + flag' },
      { label: 'Escalation Agent', sub: 'If score < threshold' },
    ],
    description: 'Every completed job triggers a 3-question SMS survey to the tenant within 2 hours. The feedback agent scores and flags issues immediately — no bad reviews slip through the cracks overnight.',
  },
  {
    num: '02',
    title: 'Pattern Detection',
    period: 'Weekly / Monthly',
    color: 'from-amber-500/10 to-transparent',
    border: 'border-amber-500/20',
    accent: 'bg-amber-400',
    accentText: 'text-amber-400',
    dotColor: '#fbbf24',
    nodes: [
      { label: 'Job History Store', sub: 'All jobs, all time' },
      { label: 'Pattern Agent', sub: 'Repeat issues · SLA drift' },
      { label: 'Property Risk Flag', sub: 'High-risk properties' },
      { label: 'Agency Health Report', sub: 'Per agency score' },
      { label: 'Tradie Signal', sub: 'Performance data' },
    ],
    description: 'The pattern agent runs weekly, scanning all job data for repeat issues at the same property, SLA drift across agencies, and individual tradie performance trends — before they become client complaints.',
  },
  {
    num: '03',
    title: 'Agent Improvement',
    period: 'Ongoing',
    color: 'from-emerald-500/10 to-transparent',
    border: 'border-emerald-500/20',
    accent: 'bg-emerald-400',
    accentText: 'text-emerald-400',
    dotColor: '#34d399',
    nodes: [
      { label: 'Signal Aggregator', sub: 'Scores + flags + errors' },
      { label: 'Team Review', sub: 'Diagnose → update prompts' },
      { label: 'Agent Redeploy', sub: 'Test → stage → release' },
      { label: 'Improved Agents', sub: '↻ re-enter system' },
    ],
    description: 'Every flag, score, and error feeds a continuous improvement cycle. The automations team reviews signals weekly, updates agent prompts, and redeploys — so agents get measurably smarter over time.',
  },
]

function PipelineNode({ label, sub, dotColor, animated, delay = 0 }) {
  return (
    <div className="flex flex-col items-center gap-1.5 min-w-[90px]">
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center border"
        style={{
          background: `${dotColor}12`,
          borderColor: `${dotColor}30`,
        }}
      >
        <div
          className="w-2.5 h-2.5 rounded-full"
          style={{ background: dotColor, boxShadow: animated ? `0 0 8px ${dotColor}` : 'none' }}
        />
      </div>
      <div className="text-center">
        <div className="text-white/80 text-[10px] font-semibold leading-tight">{label}</div>
        <div className="text-white/30 text-[9px] leading-tight mt-0.5">{sub}</div>
      </div>
    </div>
  )
}

function FlowArrow({ dotColor, animated }) {
  return (
    <div className="flex items-center flex-shrink-0 relative w-12 mt-[-20px]">
      <div className="w-full h-px" style={{ background: `${dotColor}20` }} />
      {animated && (
        <div
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: dotColor,
            boxShadow: `0 0 6px ${dotColor}`,
            animation: 'flowDot 2.5s linear infinite',
            top: '-4px',
          }}
        />
      )}
      <svg className="absolute right-0" width="6" height="10" viewBox="0 0 6 10">
        <path d="M0 0 L6 5 L0 10" fill="none" stroke={`${dotColor}40`} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  )
}

function LoopCard({ loop }) {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.3 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`rounded-2xl bg-gradient-to-r ${loop.color} border ${loop.border} p-6 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      <div className="flex items-center gap-3 mb-5">
        <span className={`text-2xl font-black font-mono ${loop.accentText}`}>{loop.num}</span>
        <div>
          <div className="text-white font-semibold text-base">{loop.title}</div>
          <div className="text-white/40 text-xs">{loop.period}</div>
        </div>
        <div className={`ml-auto text-[10px] px-2 py-1 rounded-full ${loop.accentText} border font-medium`} style={{ borderColor: loop.dotColor + '30', background: loop.dotColor + '10' }}>
          {loop.period}
        </div>
      </div>

      {/* Pipeline */}
      <div className="flex items-start overflow-x-auto pb-2 gap-0">
        {loop.nodes.map((node, i) => (
          <div key={i} className="flex items-start">
            <PipelineNode {...node} dotColor={loop.dotColor} animated={visible} delay={i * 0.5} />
            {i < loop.nodes.length - 1 && (
              <FlowArrow dotColor={loop.dotColor} animated={visible} />
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-white/5">
        <p className="text-white/50 text-xs leading-relaxed">{loop.description}</p>
      </div>
    </div>
  )
}

export default function FeedbackLoop() {
  return (
    <div className="max-w-4xl space-y-6 pb-10">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[#1B6CB2] text-xs font-mono font-medium tracking-widest uppercase">Section 04</span>
          <div className="flex-1 h-px bg-white/5" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Feedback Loop</h1>
        <p className="text-white/40 text-sm">Three nested loops that make agents continuously smarter — and keep client relationships healthy.</p>
      </div>

      <div className="space-y-4">
        {LOOPS.map((loop) => (
          <LoopCard key={loop.num} loop={loop} />
        ))}
      </div>

      {/* Summary card */}
      <div className="rounded-xl bg-[#1A1F2E] border border-white/5 p-5">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#1B6CB2]/10 flex items-center justify-center flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1B6CB2" strokeWidth="2">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
            </svg>
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm mb-2">Why the loop matters</h3>
            <p className="text-white/45 text-sm leading-relaxed">
              Most AI deployments plateau. Agents get configured, launched, and forgotten. These three loops
              prevent that. They turn every job — good or bad — into a signal that improves the system.
              Over 6–12 months, the gap between your AI-assisted team and a competitor's static workflow
              becomes very difficult to close.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
