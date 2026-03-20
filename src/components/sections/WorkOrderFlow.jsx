import { useState, useEffect, useRef } from 'react'
import { ChevronDown, ChevronUp, Play } from 'lucide-react'

const STAGES = [
  {
    num: '01',
    name: 'Intake',
    icon: '📥',
    badge: 'All channels',
    summary: 'PM or tenant raises a job via email, portal, phone, or SMS',
    color: 'border-blue-500/30',
    accent: 'text-blue-400',
    bg: 'bg-blue-500/5',
    details: [
      'Intake agent parses job request from any channel (email, web form, phone transcription, SMS)',
      'Automatically logs the job in the work order system with a unique reference number',
      'Sends instant acknowledgement to property manager confirming receipt and reference',
      'Extracts key fields: property address, issue type, urgency signals, contact details',
    ],
  },
  {
    num: '02',
    name: 'Triage',
    icon: '🔀',
    badge: 'Agent decision',
    summary: 'Triage agent categorises by trade, urgency, SLA, and location',
    color: 'border-purple-500/30',
    accent: 'text-purple-400',
    bg: 'bg-purple-500/5',
    details: [
      'Categorises job by trade type (plumbing, electrical, renovation) and urgency level',
      'Checks agency SLA requirements and flags if priority tier applies',
      'Cross-references location against tradie availability and travel zones',
      'Decision point: does scope or cost require landlord approval before proceeding?',
    ],
  },
  {
    num: '03',
    name: 'Approval',
    icon: '✅',
    badge: 'Conditional',
    summary: 'If approval needed: landlord agent sends scope and captures OK',
    color: 'border-amber-500/30',
    accent: 'text-amber-400',
    bg: 'bg-amber-500/5',
    details: [
      'Approval agent generates plain-language scope-of-works summary for landlord',
      'Includes cost estimate, urgency reason, and recommended tradie',
      'Sends via preferred contact method — email or SMS — and awaits response',
      'Captures approval digitally and logs timestamp for compliance trail',
      'If approval not required: job skips directly to dispatch',
    ],
  },
  {
    num: '04',
    name: 'Dispatch',
    icon: '🚀',
    badge: 'Auto-assign',
    summary: 'Dispatch agent assigns tradie and sends ETA to property manager',
    color: 'border-orange-500/30',
    accent: 'text-[#1B6CB2]',
    bg: 'bg-orange-500/5',
    details: [
      'Dispatch agent selects best-fit tradie based on skill, location, and current queue',
      'Sends tradie a full job briefing: property details, scope, history, and parts list',
      'Notifies PM of assigned tradie and estimated arrival window',
      'Tenant receives SMS: confirmation of booking and arrival window',
      'Real-time tracking link activated for PM portal',
    ],
  },
  {
    num: '05',
    name: 'On Site',
    icon: '🔧',
    badge: 'Voice-first',
    summary: 'Voice notes, compliance checks, and photo documentation on-site',
    color: 'border-emerald-500/30',
    accent: 'text-emerald-400',
    bg: 'bg-emerald-500/5',
    details: [
      'Tradie opens mobile app — receives full job context, site history, parts needed',
      'Voice-to-notes: speak job progress and observations, agent transcribes and structures',
      'Compliance checklist agent walks through safety steps specific to job type',
      'Photo documentation: capture images, agent labels and attaches to work order automatically',
      'Agent flags if on-site discovery changes scope — triggers re-approval workflow if needed',
    ],
  },
  {
    num: '06',
    name: 'Close Out',
    icon: '🧾',
    badge: 'Auto-notify',
    summary: 'Agent drafts invoice, PM summary, and landlord report — all sent automatically',
    color: 'border-teal-500/30',
    accent: 'text-teal-400',
    bg: 'bg-teal-500/5',
    details: [
      'Close-out agent drafts completion summary from tradie\'s voice notes and photos',
      'Generates invoice with all job details and attaches to work order',
      'Sends PM a professional job completion report with photos and outcome summary',
      'Landlord receives a plain-language report with before/after photos if applicable',
      'Invoice delivered to accounting system (Xero / MYOB) within 24hrs of completion',
    ],
  },
  {
    num: '07',
    name: 'Review',
    icon: '📊',
    badge: 'Feedback loop',
    summary: 'Feedback agent sends tenant survey and updates ops data feed',
    color: 'border-pink-500/30',
    accent: 'text-pink-400',
    bg: 'bg-pink-500/5',
    details: [
      'Feedback agent sends tenant a 3-question SMS survey within 2hrs of job completion',
      'PM confirmation request sent to verify quality and close the loop',
      'Scores processed and logged — below threshold triggers escalation agent',
      'Data feeds into ops dashboard: KPIs updated, repeat issues flagged',
      'Tradie performance score updated based on feedback and completion time',
    ],
  },
]

export default function WorkOrderFlow() {
  const [expanded, setExpanded] = useState(null)
  const [tracerActive, setTracerActive] = useState(false)
  const [tracerStep, setTracerStep] = useState(-1)
  const tracerRef = useRef(null)

  const runTracer = () => {
    setTracerActive(true)
    setTracerStep(0)
    setExpanded(null)
  }

  useEffect(() => {
    if (!tracerActive) return
    if (tracerStep >= STAGES.length) {
      setTimeout(() => {
        setTracerActive(false)
        setTracerStep(-1)
      }, 800)
      return
    }
    setExpanded(tracerStep)
    const timer = setTimeout(() => {
      setTracerStep(prev => prev + 1)
    }, 600)
    return () => clearTimeout(timer)
  }, [tracerActive, tracerStep])

  return (
    <div className="max-w-3xl space-y-6 pb-10">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[#1B6CB2] text-xs font-mono font-medium tracking-widest uppercase">Section 03</span>
          <div className="flex-1 h-px bg-white/5" />
        </div>
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Work Order Flow</h1>
            <p className="text-white/40 text-sm">A complete job lifecycle — from intake to review — managed by agents at every step.</p>
          </div>
          <button
            onClick={runTracer}
            disabled={tracerActive}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1B6CB2] hover:bg-[#2589D4] disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-[#1B6CB2]/20 flex-shrink-0"
          >
            <Play size={13} />
            {tracerActive ? 'Tracing...' : 'Trace a job'}
          </button>
        </div>
      </div>

      {/* Flow stages */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-[27px] top-8 bottom-8 w-px bg-white/5" />

        {/* Tracer ball */}
        {tracerActive && tracerStep >= 0 && tracerStep < STAGES.length && (
          <div
            className="absolute left-[23px] w-2 h-2 rounded-full bg-[#1B6CB2] shadow-lg shadow-[#1B6CB2]/50 z-20 transition-all duration-500"
            style={{ top: `${(tracerStep / STAGES.length) * 100}%` }}
          />
        )}

        <div className="space-y-3">
          {STAGES.map((stage, i) => {
            const isExpanded = expanded === i
            const isTracerHere = tracerActive && tracerStep === i
            return (
              <div
                key={i}
                className={`relative transition-all duration-200 ${isTracerHere ? 'scale-[1.01]' : ''}`}
              >
                <div
                  onClick={() => !tracerActive && setExpanded(isExpanded ? null : i)}
                  className={`flex items-start gap-4 rounded-xl border ${stage.color} ${stage.bg} p-4 cursor-pointer hover:bg-white/[0.03] transition-all duration-200 ${isExpanded ? 'border-opacity-100' : 'border-opacity-50'} ${isTracerHere ? 'ring-1 ring-[#1B6CB2]/40' : ''}`}
                >
                  {/* Node */}
                  <div className={`w-6 h-6 rounded-full bg-[#1A1F2E] border ${stage.color} flex items-center justify-center flex-shrink-0 mt-0.5 z-10 relative`}>
                    <div className={`w-2 h-2 rounded-full ${isExpanded || isTracerHere ? 'bg-[#1B6CB2]' : 'bg-white/20'} transition-colors`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className={`text-xs font-mono font-bold ${stage.accent}`}>{stage.num}</span>
                      <span className="text-white font-semibold text-sm">{stage.name}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${stage.bg} border ${stage.color} ${stage.accent} font-medium`}>{stage.badge}</span>
                    </div>
                    <p className="text-white/50 text-xs leading-relaxed">{stage.summary}</p>

                    {isExpanded && (
                      <ul className="mt-3 pt-3 border-t border-white/5 space-y-2">
                        {stage.details.map((d, j) => (
                          <li key={j} className="flex items-start gap-2 text-xs text-white/55 leading-relaxed">
                            <div className={`w-1 h-1 rounded-full mt-1.5 flex-shrink-0 ${stage.accent.replace('text-', 'bg-')}`} />
                            {d}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex-shrink-0 mt-0.5 text-white/20">
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </div>
                </div>

                {/* Connector arrow */}
                {i < STAGES.length - 1 && (
                  <div className="flex justify-start pl-[25px] py-0.5">
                    <svg width="8" height="12" viewBox="0 0 8 12">
                      <path d="M4 0 L4 8 M1 5 L4 8 L7 5" stroke="rgba(255,255,255,0.08)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
