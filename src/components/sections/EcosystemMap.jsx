import { useState } from 'react'
import { X } from 'lucide-react'

const ROLES = [
  // Internal - left side
  {
    id: 'admin',
    label: 'Admin / Dispatch',
    sub: 'Job triage, scheduling',
    group: 'internal',
    color: 'text-purple-300',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    glow: 'shadow-purple-500/20',
    x: 8, y: 22,
    useCases: [
      'Auto-triage incoming work orders: categorise by trade, urgency, location and agency',
      'Draft and send job confirmations, delays, and ETAs to property managers',
      'Flag overdue or unacknowledged jobs and escalate automatically',
      'Reconcile job completions against invoices at end of day',
      'Answer internal questions: "What\'s the SLA for this agency?" or "Who\'s on call tonight?"',
    ],
  },
  {
    id: 'cs',
    label: 'Customer Service',
    sub: 'Comms, complaints, follow-up',
    group: 'internal',
    color: 'text-purple-300',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    glow: 'shadow-purple-500/20',
    x: 8, y: 42,
    useCases: [
      'Draft empathetic, on-brand replies to tenant and landlord enquiries in seconds',
      'Summarise job history for any property before picking up the phone',
      'Handle after-hours FAQ responses: job status, expected arrival, complaint acknowledgement',
      'Track satisfaction patterns across agencies and flag relationships at risk',
      'Generate weekly agency update reports automatically',
    ],
  },
  {
    id: 'management',
    label: 'Management',
    sub: 'Reports, KPIs, ops digest',
    group: 'internal',
    color: 'text-purple-300',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    glow: 'shadow-purple-500/20',
    x: 8, y: 62,
    useCases: [
      'Daily operations digest: jobs completed, outstanding, at-risk',
      'Capacity and scheduling insight: who\'s overloaded, where are the gaps',
      'Agency relationship health scores based on complaint and response data',
      'Draft reports for agency review meetings or new agency pitches',
      'Monitor KPIs against targets with plain-language commentary',
    ],
  },
  {
    id: 'automations',
    label: 'Automations Team',
    sub: 'Builds, monitors, iterates',
    group: 'internal',
    color: 'text-purple-300',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    glow: 'shadow-purple-500/20',
    x: 8, y: 80,
    useCases: [
      'Suggest optimisations based on workflow bottlenecks flagged by other agents',
      'Test and validate new agent configurations before rollout',
      'Document agent logic, prompt libraries and integration points',
      'Monitor agent errors and hallucinations across the network',
      'Build the feedback loop: staff input → prompt improvements → re-deployment',
    ],
  },
  // Field - bottom
  {
    id: 'field',
    label: 'Field Technicians',
    sub: 'Plumbers & Electricians',
    group: 'field',
    color: 'text-orange-300',
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/30',
    glow: 'shadow-orange-500/20',
    x: 50, y: 88,
    useCases: [
      'Voice-to-job-notes: speak a summary after a job, agent writes it up formatted correctly',
      'On-site compliance checklist agent: prompts correct safety steps per job type',
      '"What do I need for this job?" — agent pulls job details, site history, and parts required',
      'Photo documentation assistant: capture, label, and attach images to work order automatically',
      'After-job report: agent drafts completion summary for the agency in plain language',
    ],
  },
  // External - right side
  {
    id: 'pms',
    label: 'Property Managers',
    sub: 'Status updates, approvals',
    group: 'external',
    color: 'text-teal-300',
    bg: 'bg-teal-500/10',
    border: 'border-teal-500/30',
    glow: 'shadow-teal-500/20',
    x: 80, y: 22,
    useCases: [
      'Automated job status updates at every milestone (assigned, en route, completed, invoiced)',
      'Instant responses to "Where is my tradie?" without your team picking up the phone',
      'Agent-drafted scope-of-works summaries for landlord approval before work begins',
      'Monthly maintenance performance reports per agency, auto-generated',
      'Proactive alerts: "This property has had 3 hot water issues in 6 months"',
    ],
  },
  {
    id: 'landlords',
    label: 'Landlords',
    sub: 'Scope approval, cost reports',
    group: 'external',
    color: 'text-teal-300',
    bg: 'bg-teal-500/10',
    border: 'border-teal-500/30',
    glow: 'shadow-teal-500/20',
    x: 80, y: 42,
    useCases: [
      'Plain-language job summaries after every completed repair (no jargon)',
      'Before/after photo reports emailed automatically post-job',
      'Maintenance cost history and budget tracking by property',
      'Proactive maintenance suggestions based on job history and property age',
      'Approval workflow: send scope + cost, capture approval, confirm booking — all automated',
    ],
  },
  {
    id: 'tenants',
    label: 'Tenants',
    sub: 'Booking comms, feedback',
    group: 'external',
    color: 'text-teal-300',
    bg: 'bg-teal-500/10',
    border: 'border-teal-500/30',
    glow: 'shadow-teal-500/20',
    x: 80, y: 62,
    useCases: [
      'Booking confirmation and tradie arrival window notifications via SMS',
      'FAQ agent: "Am I responsible for this repair?" answered instantly',
      'Post-job feedback collection (30 seconds, conversational)',
      'Follow-up: "Did the repair resolve your issue?" — flags if not',
      'Escalation path: identifies urgency (no hot water, gas leak) and routes immediately',
    ],
  },
  {
    id: 'agencies',
    label: 'Real Estate Agencies',
    sub: 'Monthly reports, SLA tracking',
    group: 'external',
    color: 'text-teal-300',
    bg: 'bg-teal-500/10',
    border: 'border-teal-500/30',
    glow: 'shadow-teal-500/20',
    x: 80, y: 80,
    useCases: [
      'Automated job status updates at every milestone',
      'Monthly maintenance performance reports',
      'SLA compliance tracking and breach alerts',
      'Relationship health scores and trend analysis',
      'New agency onboarding workflow automation',
    ],
  },
]

const CENTER = { x: 50, y: 50 }

function getRolePos(role, svgW, svgH) {
  return { cx: (role.x / 100) * svgW, cy: (role.y / 100) * svgH }
}

export default function EcosystemMap() {
  const [selected, setSelected] = useState(null)

  const svgW = 700
  const svgH = 500
  const centerX = CENTER.x / 100 * svgW
  const centerY = CENTER.y / 100 * svgH

  const selectedRole = ROLES.find(r => r.id === selected)

  return (
    <div className="max-w-5xl space-y-6 pb-10">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[#1B6CB2] text-xs font-mono font-medium tracking-widest uppercase">Section 02</span>
          <div className="flex-1 h-px bg-white/5" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Ecosystem Map</h1>
        <p className="text-white/40 text-sm">Every role connected through the Agent Orchestration Layer. Click any node to explore use cases.</p>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 text-xs text-white/40">
        <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-purple-400" /> Internal roles</div>
        <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-orange-400" /> Field trades</div>
        <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-teal-400" /> External stakeholders</div>
        <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-amber-400" /> Agent layer</div>
      </div>

      <div className="space-y-4">
        {/* SVG Map */}
        <div className="rounded-2xl bg-[#1A1F2E] border border-white/5 overflow-hidden relative">
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-auto"
            style={{ maxHeight: '340px' }}
          >
            {/* Background subtle grid */}
            <defs>
              <pattern id="mapgrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="0.5"/>
              </pattern>
              <filter id="glow-amber">
                <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
              <filter id="glow-role">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
            </defs>
            <rect width={svgW} height={svgH} fill="url(#mapgrid)" />

            {/* Connector lines */}
            {ROLES.map(role => {
              const { cx, cy } = getRolePos(role, svgW, svgH)
              const isSelected = selected === role.id
              const color = role.group === 'internal' ? '#a855f7' : role.group === 'field' ? '#f97316' : '#14b8a6'
              return (
                <line
                  key={role.id + '-line'}
                  x1={centerX} y1={centerY}
                  x2={cx} y2={cy}
                  stroke={isSelected ? color : 'rgba(255,255,255,0.06)'}
                  strokeWidth={isSelected ? 1.5 : 0.8}
                  strokeDasharray={isSelected ? '' : '4,4'}
                />
              )
            })}

            {/* Center node — Agent Orchestration Layer */}
            <g filter="url(#glow-amber)">
              <circle cx={centerX} cy={centerY} r={38} fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.4)" strokeWidth="1.5" />
              <circle cx={centerX} cy={centerY} r={24} fill="rgba(245,158,11,0.15)" stroke="rgba(245,158,11,0.6)" strokeWidth="1" />
              <circle cx={centerX} cy={centerY} r={8} fill="#f59e0b" />
            </g>
            <text x={centerX} y={centerY + 52} textAnchor="middle" fill="rgba(245,158,11,0.9)" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">Agent Orchestration</text>
            <text x={centerX} y={centerY + 65} textAnchor="middle" fill="rgba(245,158,11,0.5)" fontSize="8.5" fontFamily="Inter, sans-serif">Routes · Drafts · Escalates · Logs</text>

            {/* Role nodes */}
            {ROLES.map(role => {
              const { cx, cy } = getRolePos(role, svgW, svgH)
              const isSelected = selected === role.id
              const color = role.group === 'internal' ? '#a855f7' : role.group === 'field' ? '#f97316' : '#14b8a6'
              const fillOpacity = isSelected ? 0.3 : 0.12
              return (
                <g
                  key={role.id}
                  onClick={() => setSelected(selected === role.id ? null : role.id)}
                  style={{ cursor: 'pointer' }}
                  filter={isSelected ? 'url(#glow-role)' : ''}
                >
                  <circle
                    cx={cx} cy={cy} r={isSelected ? 22 : 18}
                    fill={`rgba(${color === '#a855f7' ? '168,85,247' : color === '#f97316' ? '249,115,22' : '20,184,166'},${fillOpacity})`}
                    stroke={color}
                    strokeWidth={isSelected ? 1.5 : 0.8}
                    opacity={isSelected ? 1 : 0.7}
                  />
                  {isSelected && (
                    <circle cx={cx} cy={cy} r={28} fill="none" stroke={color} strokeWidth={0.5} opacity={0.3} />
                  )}
                  <circle cx={cx} cy={cy} r={5} fill={color} opacity={isSelected ? 1 : 0.7} />
                  <text x={cx} y={cy + (cy > svgH * 0.75 ? 36 : -26)} textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">
                    {role.label}
                  </text>
                  <text x={cx} y={cy + (cy > svgH * 0.75 ? 48 : -16)} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="8" fontFamily="Inter, sans-serif">
                    {role.sub}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        {/* Role detail — below SVG */}
        {selectedRole ? (
          <div className="rounded-2xl bg-[#1A1F2E] border border-white/5 p-4 section-enter">
            <div className="flex items-start justify-between mb-3">
              <div>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${selectedRole.bg} ${selectedRole.color} ${selectedRole.border} border`}>
                  {selectedRole.group === 'internal' ? 'Internal' : selectedRole.group === 'field' ? 'Field' : 'External'}
                </span>
                <h3 className="text-white font-semibold text-sm mt-2">{selectedRole.label}</h3>
                <p className="text-white/40 text-xs mt-0.5">{selectedRole.sub}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-white/30 hover:text-white/60 transition-colors">
                <X size={13} />
              </button>
            </div>
            <p className="text-white/25 text-[10px] uppercase tracking-widest font-medium mb-2">Agent Use Cases</p>
            <div className="grid grid-cols-1 gap-2">
              {selectedRole.useCases.map((uc, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className={`w-1 h-1 rounded-full mt-1.5 flex-shrink-0 ${selectedRole.group === 'internal' ? 'bg-purple-400' : selectedRole.group === 'field' ? 'bg-orange-400' : 'bg-teal-400'}`} />
                  <span className="text-white/55 text-xs leading-relaxed">{uc}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-xl bg-white/[0.02] border border-white/5 p-4 text-center">
            <p className="text-white/25 text-xs">Click any node above to explore that role's AI agent use cases</p>
          </div>
        )}
      </div>
    </div>
  )
}
