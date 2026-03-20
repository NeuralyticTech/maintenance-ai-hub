import { useState } from 'react'
import { AlertTriangle, CheckCircle, Shield, Zap, Lock } from 'lucide-react'

const PHASES = [
  {
    num: '01',
    name: 'Discovery',
    period: 'Weeks 1–2',
    color: 'from-orange-500/20 to-orange-500/5',
    border: 'border-orange-500/30',
    items: [
      'Role & task audit across your team',
      'Map repetitive tasks per role cluster',
      'Review existing tools & integrations',
      'Set adoption KPIs and baseline metrics',
    ],
  },
  {
    num: '02',
    name: 'Build & Configure',
    period: 'Weeks 3–6',
    color: 'from-amber-500/20 to-amber-500/5',
    border: 'border-amber-500/30',
    items: [
      'Build agent templates per role cluster',
      'Connect to work order system, email, CRM',
      'Internal testing with automations team',
      'Create agent prompt library & guardrails',
    ],
  },
  {
    num: '03',
    name: '1-on-1 Rollout',
    period: 'Weeks 7–12',
    color: 'from-blue-500/20 to-blue-500/5',
    border: 'border-blue-500/30',
    items: [
      'Individual onboarding sessions (your team)',
      'Custom agent tweaks per person',
      'Feedback loops and quick wins documented',
      'Staff capability scores tracked',
    ],
  },
  {
    num: '04',
    name: 'Optimise & Scale',
    period: 'Ongoing',
    color: 'from-emerald-500/20 to-emerald-500/5',
    border: 'border-emerald-500/30',
    items: [
      'Monthly agent performance reviews',
      'New use cases as AI tools evolve',
      'Expand to external stakeholders (PMs, landlords)',
      'Quarterly training and team showcases',
    ],
  },
]

const RISKS = [
  {
    icon: AlertTriangle,
    risk: 'Low staff adoption',
    mitigation: '1-on-1 onboarding starting with the task each person hates most. First win = committed user.',
    color: 'text-amber-400',
  },
  {
    icon: AlertTriangle,
    risk: 'Agents giving wrong info',
    mitigation: 'Human-in-the-loop for all outbound comms in Phase 1. Agents draft, humans approve. Trust earned over 4–6 weeks before autonomy granted.',
    color: 'text-red-400',
  },
  {
    icon: Zap,
    risk: 'Over-reliance / skill atrophy',
    mitigation: 'Agents augment, not replace. Staff stay accountable for decisions. Agents handle volume work, people handle judgment calls.',
    color: 'text-blue-400',
  },
  {
    icon: Lock,
    risk: 'Platform lock-in',
    mitigation: 'Document all prompt logic and agent configs independently of platform from day one.',
    color: 'text-purple-400',
  },
  {
    icon: Shield,
    risk: 'Data sensitivity',
    mitigation: 'Strict data handling protocols. Agents never hold or transmit sensitive access codes or financial data without encryption.',
    color: 'text-emerald-400',
  },
]

export default function RolloutPlan() {
  const [activePhase, setActivePhase] = useState(null)

  return (
    <div className="max-w-5xl space-y-8 pb-10">
      {/* Executive Summary */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[#E8500A] text-xs font-mono font-medium tracking-widest uppercase">Section 01</span>
          <div className="flex-1 h-px bg-white/5" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Rollout Plan</h1>
        <p className="text-white/40 text-sm">90-day deployment strategy for your maintenance company</p>
      </div>

      {/* Executive summary card */}
      <div className="relative rounded-2xl bg-[#1A1F2E] border border-[#E8500A]/20 p-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#E8500A]/5 rounded-full blur-2xl pointer-events-none" />
        <div className="flex items-start gap-3 mb-4">
          <div className="w-1 h-12 bg-[#E8500A] rounded-full flex-shrink-0" />
          <div>
            <h2 className="text-white font-semibold text-base mb-2">Executive Summary</h2>
            <p className="text-white/60 text-sm leading-relaxed max-w-3xl">
              You're building something genuinely significant: a maintenance company where every person —
              from field tech to customer service rep — has an AI agent working alongside them.
              Done well, this frees your staff to do the high-value work that wins and keeps clients.
              For a business already trusted by 150+ property management agencies and 50,000+ jobs completed,
              this isn't just productivity — it's the infrastructure for your next stage of growth.
            </p>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { value: 'Your team', label: 'Staff getting agents', sub: 'every role, every cluster' },
          { value: '800+ hrs', label: 'Freed per month', sub: 'redirected to growth work' },
          { value: '2,000+', label: 'Work orders/month', sub: 'across your service area' },
        ].map((m, i) => (
          <div key={i} className="rounded-xl bg-[#1A1F2E] border border-[#E8500A]/20 p-5 hover:border-[#E8500A]/40 transition-colors">
            <div className="text-4xl font-black text-[#E8500A] tracking-tight mb-1">{m.value}</div>
            <div className="text-white font-semibold text-sm mb-1">{m.label}</div>
            <div className="text-white/40 text-xs">{m.sub}</div>
          </div>
        ))}
      </div>

      {/* Business Case */}
      <div className="rounded-xl bg-[#1A1F2E] border border-white/5 p-6">
        <h2 className="text-white font-semibold text-base mb-3 flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-[#E8500A]/20 flex items-center justify-center">
            <Zap size={11} className="text-[#E8500A]" />
          </div>
          The Business Case
        </h2>
        <p className="text-white/60 text-sm leading-relaxed">
          If each member of your team saves 45 minutes/day through AI-assisted work, that's roughly{' '}
          <span className="text-white font-medium">800+ hours freed per month</span>. At $35–45/hr, that's{' '}
          <span className="text-[#E8500A] font-semibold">$28k–36k/month</span> in capacity redirected toward
          customer service and growth. That's not a productivity stat — that's a competitive advantage.
          For a company already built around responsiveness to property managers, this is the multiplier
          that takes you from great to untouchable.
        </p>
      </div>

      {/* Rollout Phases Timeline */}
      <div>
        <h2 className="text-white font-semibold text-base mb-4">90-Day Rollout Phases</h2>
        <div className="grid grid-cols-4 gap-3">
          {PHASES.map((phase, i) => (
            <div
              key={i}
              onClick={() => setActivePhase(activePhase === i ? null : i)}
              className={`relative rounded-xl bg-gradient-to-b ${phase.color} border ${phase.border} p-4 cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:shadow-lg`}
            >
              {/* Connector line */}
              {i < PHASES.length - 1 && (
                <div className="absolute top-1/2 -right-1.5 w-3 h-px bg-white/10 z-10" />
              )}
              <div className="text-[#E8500A] text-2xl font-black mb-1 font-mono">{phase.num}</div>
              <div className="text-white font-semibold text-sm mb-0.5">{phase.name}</div>
              <div className="text-white/40 text-xs mb-3">{phase.period}</div>
              {activePhase === i && (
                <ul className="space-y-1.5 mt-3 border-t border-white/10 pt-3">
                  {phase.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs text-white/60">
                      <CheckCircle size={10} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {activePhase !== i && (
                <div className="text-white/25 text-[10px]">Click to expand</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Platform Note */}
      <div className="rounded-xl bg-[#1A1F2E] border border-white/5 p-5">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/40">
              <circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>
            </svg>
          </div>
          <div>
            <h3 className="text-white/70 font-semibold text-sm mb-2">Platform Note</h3>
            <p className="text-white/40 text-sm leading-relaxed">
              This plan is platform-agnostic. The discovery phase would include a proper evaluation against
              your work order system, email stack, and communication channels.
              What matters more than the platform is the{' '}
              <span className="text-white/60">agent design</span> — the prompts, the guardrails, the feedback loops.
              We build those to be portable from day one.
            </p>
          </div>
        </div>
      </div>

      {/* Risk Table */}
      <div>
        <h2 className="text-white font-semibold text-base mb-4">Key Risks & Mitigations</h2>
        <div className="rounded-xl bg-[#1A1F2E] border border-white/5 overflow-hidden">
          <div className="grid grid-cols-[auto_1fr_2fr] gap-0 text-xs text-white/30 uppercase tracking-widest font-medium px-5 py-3 border-b border-white/5">
            <div className="w-8" />
            <div>Risk</div>
            <div>Mitigation</div>
          </div>
          {RISKS.map((r, i) => {
            const Icon = r.icon
            return (
              <div key={i} className={`grid grid-cols-[auto_1fr_2fr] gap-4 items-start px-5 py-4 ${i < RISKS.length - 1 ? 'border-b border-white/5' : ''} hover:bg-white/[0.02] transition-colors`}>
                <Icon size={14} className={`${r.color} mt-0.5 flex-shrink-0`} />
                <div className="text-white/70 text-sm font-medium">{r.risk}</div>
                <div className="text-white/40 text-sm leading-relaxed">{r.mitigation}</div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
