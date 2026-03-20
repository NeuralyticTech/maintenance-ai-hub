import { X, CheckCircle, AlertTriangle, Zap, Lock, Shield } from 'lucide-react'
import { useState } from 'react'

const PHASES = [
  { num: '01', name: 'Discovery',        period: 'Weeks 1–2', color: '#1B6CB2',
    items: ['Role & task audit across all staff','Map repetitive tasks per role cluster','Review existing tools & integrations','Set adoption KPIs and baseline metrics'] },
  { num: '02', name: 'Build & Configure', period: 'Weeks 3–6', color: '#2589D4',
    items: ['Build agent templates per role cluster','Connect to work order system, email, CRM','Internal testing with automations team','Create agent prompt library & guardrails'] },
  { num: '03', name: '1-on-1 Rollout',   period: 'Weeks 7–12', color: '#3B9DE0',
    items: ['Individual onboarding sessions (all staff)','Custom agent tweaks per person','Feedback loops and quick wins documented','Staff capability scores tracked'] },
  { num: '04', name: 'Optimise & Scale', period: 'Ongoing',    color: '#5DB8F0',
    items: ['Monthly agent performance reviews','New use cases as AI tools evolve','Expand to PMs and landlords','Quarterly training showcases'] },
]

const RISKS = [
  { icon: AlertTriangle, risk: 'Low staff adoption',         color: 'text-amber-400',   mitigation: '1-on-1 onboarding starting with the task each person hates most.' },
  { icon: AlertTriangle, risk: 'Agents giving wrong info',   color: 'text-red-400',     mitigation: 'Human-in-the-loop for all outbound comms in Phase 1. Agents draft, humans approve.' },
  { icon: Zap,           risk: 'Over-reliance',              color: 'text-blue-400',    mitigation: 'Agents augment, not replace. Staff stay accountable for all decisions.' },
  { icon: Lock,          risk: 'Platform lock-in',           color: 'text-purple-400',  mitigation: 'Document all prompt logic independently of platform from day one.' },
  { icon: Shield,        risk: 'Data sensitivity',           color: 'text-emerald-400', mitigation: 'Strict protocols. Agents never transmit sensitive data without encryption.' },
]

export default function RolloutPanel({ onClose }) {
  const [activePhase, setActivePhase] = useState(null)

  return (
    <div
      className="fixed top-14 right-0 bottom-0 z-30 panel-right flex flex-col"
      style={{
        width: 400,
        background: 'rgba(10,14,20,0.94)',
        backdropFilter: 'blur(20px)',
        borderLeft: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 flex-shrink-0 border-b border-white/5">
        <div className="flex items-center gap-2.5">
          <span className="text-[#1B6CB2] text-xs font-mono font-bold">01</span>
          <span className="text-white font-semibold text-sm">Rollout Plan</span>
        </div>
        <button onClick={onClose} className="w-7 h-7 rounded-lg flex items-center justify-center text-white/30 hover:text-white/70 hover:bg-white/5 transition-all">
          <X size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scroll px-5 py-5 space-y-6 section-enter">

        {/* Exec summary */}
        <div className="rounded-xl border border-[#1B6CB2]/25 p-4" style={{ background: 'rgba(27,108,178,0.06)' }}>
          <div className="flex items-start gap-2 mb-2">
            <div className="w-0.5 h-10 rounded-full bg-[#1B6CB2] flex-shrink-0 mt-0.5" />
            <p className="text-white/65 text-xs leading-relaxed">
              You're building something significant: a maintenance company where every person —
              field tech to customer service rep — has an AI agent alongside them.
              For a business already trusted by <span className="text-white">150+ PM agencies</span> and <span className="text-white">50,000+ jobs</span>,
              this is the infrastructure for your next stage of growth.
            </p>
          </div>
        </div>

        {/* Metric cards */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { v: 'Team',   l: 'Staff', s: 'getting agents' },
            { v: '~800h',  l: 'Freed', s: 'per month' },
            { v: '2k+',    l: 'Orders', s: 'per month' },
          ].map((m, i) => (
            <div key={i} className="rounded-xl border border-[#1B6CB2]/20 p-3 text-center" style={{ background: 'rgba(27,108,178,0.05)' }}>
              <div className="text-[#2589D4] font-black text-xl leading-none mb-1">{m.v}</div>
              <div className="text-white/70 text-[10px] font-semibold">{m.l}</div>
              <div className="text-white/30 text-[9px]">{m.s}</div>
            </div>
          ))}
        </div>

        {/* Business case */}
        <div className="rounded-xl bg-white/[0.03] border border-white/5 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap size={12} className="text-[#2589D4]" />
            <span className="text-white/70 text-xs font-semibold">The Business Case</span>
          </div>
          <p className="text-white/50 text-xs leading-relaxed">
            45 min/day saved × your team = <span className="text-white font-medium">800+ hrs/month</span>.
            At $35–45/hr that's <span className="text-[#2589D4] font-bold">$28k–36k/month</span> redirected
            to customer service and growth. That's not a productivity stat — that's a competitive advantage.
          </p>
        </div>

        {/* Phases */}
        <div>
          <p className="text-white/25 text-[10px] uppercase tracking-widest font-medium mb-3">90-Day Phases</p>
          <div className="space-y-2">
            {PHASES.map((p, i) => (
              <div key={i}
                onClick={() => setActivePhase(activePhase === i ? null : i)}
                className="rounded-xl p-3 cursor-pointer hover:bg-white/[0.03] transition-all border border-white/5 hover:border-white/10"
                style={{ borderLeftColor: p.color + '60', borderLeftWidth: 2 }}>
                <div className="flex items-center gap-2.5">
                  <span className="font-black text-sm font-mono" style={{ color: p.color }}>{p.num}</span>
                  <span className="text-white/80 text-xs font-semibold flex-1">{p.name}</span>
                  <span className="text-white/25 text-[9px]">{p.period}</span>
                </div>
                {activePhase === i && (
                  <ul className="mt-2 pt-2 border-t border-white/5 space-y-1.5">
                    {p.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-1.5 text-[11px] text-white/50">
                        <CheckCircle size={9} className="mt-0.5 flex-shrink-0" style={{ color: p.color }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Risks */}
        <div>
          <p className="text-white/25 text-[10px] uppercase tracking-widest font-medium mb-3">Key Risks & Mitigations</p>
          <div className="rounded-xl bg-white/[0.02] border border-white/5 overflow-hidden">
            {RISKS.map((r, i) => {
              const Icon = r.icon
              return (
                <div key={i} className={`flex items-start gap-3 px-4 py-3 ${i < RISKS.length - 1 ? 'border-b border-white/5' : ''}`}>
                  <Icon size={12} className={`${r.color} mt-0.5 flex-shrink-0`} />
                  <div>
                    <div className="text-white/70 text-xs font-medium mb-0.5">{r.risk}</div>
                    <div className="text-white/35 text-[11px] leading-relaxed">{r.mitigation}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Platform note */}
        <div className="rounded-xl bg-white/[0.02] border border-white/5 p-4">
          <p className="text-white/35 text-[11px] leading-relaxed">
            <span className="text-white/55 font-medium">Platform agnostic. </span>
            The discovery phase evaluates your work order system, email stack, and comms channels.
            What matters most is the agent design — the prompts, the guardrails, the feedback loops.
            We build those to be portable from day one.
          </p>
        </div>
      </div>
    </div>
  )
}
