import { useState } from 'react'
import { Smartphone, Monitor, GitBranch } from 'lucide-react'

const MOBILE_STACK = [
  { name: 'React Native (Expo)', role: 'Cross-platform iOS + Android, fast iteration', tag: 'Framework' },
  { name: 'Whisper API (OpenAI)', role: 'Voice-to-text for job notes and commands', tag: 'AI' },
  { name: 'expo-image-picker', role: 'Photo capture and labelling from device camera', tag: 'Native' },
  { name: 'SQLite + sync', role: 'Offline-first local storage, syncs on reconnect', tag: 'Data' },
  { name: 'Push Notifications', role: 'Job assignments, ETA updates, urgent alerts', tag: 'Comms' },
  { name: 'Biometric Auth', role: 'Face ID / fingerprint for secure quick login', tag: 'Security' },
]

const MOBILE_SCREENS = [
  { name: 'Job Queue', icon: '📋', desc: "Today's assigned jobs, sorted by urgency and location proximity" },
  { name: 'Job Detail', icon: '📍', desc: 'Full brief: property history, scope, parts needed, site notes and contacts' },
  { name: 'Voice Note', icon: '🎙️', desc: 'One-tap record — auto-transcribed and structured into the work order by agent' },
  { name: 'Photo Capture', icon: '📷', desc: 'Capture, annotate, auto-attach images to work order with AI labelling' },
  { name: 'Compliance Checklist', icon: '✅', desc: 'Job-type-specific safety steps — must be signed off before job closes' },
  { name: 'Close Job', icon: '🏁', desc: 'Review agent-drafted completion summary, make edits, submit with one tap' },
]

const HQ_STACK = [
  { name: 'React + Vite', role: 'Fast SPA, component-driven architecture', tag: 'Framework' },
  { name: 'Tailwind CSS', role: 'Utility-first styling for rapid UI development', tag: 'UI' },
  { name: 'Recharts / Nivo', role: 'Data visualisation — job volumes, SLA trends, satisfaction scores', tag: 'Charts' },
  { name: 'React Query', role: 'Server state management with real-time polling', tag: 'Data' },
  { name: 'WebSockets', role: 'Live job status updates without page refresh', tag: 'Realtime' },
  { name: 'Supabase', role: 'Postgres DB + real-time subscriptions + auth', tag: 'Backend' },
  { name: 'Supabase Edge Functions', role: 'Agent trigger logic and webhook handlers', tag: 'Serverless' },
  { name: 'OpenAI / Anthropic API', role: 'Agent completions — drafting, triage, analysis', tag: 'AI' },
  { name: 'Resend', role: 'Transactional email — PM updates, landlord reports', tag: 'Email' },
  { name: 'Twilio', role: 'SMS — tenant notifications and feedback surveys', tag: 'SMS' },
]

const HQ_VIEWS = [
  { name: 'Live Ops Board', icon: '⚡', desc: 'All active jobs in a kanban-style board with real-time status updates — Intake, Triaged, Dispatched, On Site, Complete' },
  { name: 'Agent Activity Feed', icon: '🤖', desc: 'Chronological log of every agent action in the last 24hrs — what was drafted, sent, escalated, or flagged' },
  { name: 'Agency Health', icon: '🏢', desc: 'Table of all 150+ PM agencies with satisfaction score, open jobs, overdue count, and last contact timestamp' },
  { name: 'Tradie Dashboard', icon: '🔧', desc: "Each tradie's jobs today, completion rate, average feedback score, and time-on-site metrics" },
  { name: 'Feedback Inbox', icon: '💬', desc: 'All post-job surveys and PM feedback in one view — flagged issues highlighted in red, trends surfaced automatically' },
  { name: 'Pattern Reports', icon: '📈', desc: 'Weekly/monthly AI-generated insights: repeat properties, SLA drift, volume trends, agency relationship health' },
]

const INTEGRATIONS = [
  { name: 'Work Order System', desc: 'Bidirectional sync via REST API or webhook — existing system stays in place', dir: '↔', color: 'text-blue-400' },
  { name: 'Email (Gmail / Outlook)', desc: 'Agent reads and drafts via API — full inbox context for triage', dir: '↔', color: 'text-purple-400' },
  { name: 'Calendar', desc: 'Job scheduling and tradie availability — no double-booking', dir: '←', color: 'text-amber-400' },
  { name: 'Xero / MYOB', desc: 'Invoice sync post-job completion — within 24hrs, automatically', dir: '→', color: 'text-emerald-400' },
  { name: 'Google Maps API', desc: 'Tradie dispatch optimisation and routing — reduce drive time, increase jobs/day', dir: '←', color: 'text-red-400' },
]

const TAG_COLORS = {
  Framework: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  AI: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  Native: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  Data: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Comms: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
  Security: 'bg-red-500/10 text-red-400 border-red-500/20',
  UI: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
  Charts: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  Realtime: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Backend: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  Serverless: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  Email: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  SMS: 'bg-lime-500/10 text-lime-400 border-lime-500/20',
}

export default function TechStack() {
  const [tab, setTab] = useState('mobile')

  return (
    <div className="max-w-5xl space-y-6 pb-10">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[#1B6CB2] text-xs font-mono font-medium tracking-widest uppercase">Section 05</span>
          <div className="flex-1 h-px bg-white/5" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Tech Stack</h1>
        <p className="text-white/40 text-sm">Purpose-built tools for field and HQ — modern, scalable, and integrated from day one.</p>
      </div>

      {/* Tab switcher */}
      <div className="flex items-center gap-2 p-1 rounded-xl bg-[#1A1F2E] border border-white/5 w-fit">
        {[
          { id: 'mobile', label: 'Field Agent App', icon: Smartphone },
          { id: 'hq', label: 'HQ Dashboard', icon: Monitor },
          { id: 'integrations', label: 'Integrations', icon: GitBranch },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              tab === id
                ? 'bg-[#1B6CB2] text-white shadow-lg shadow-[#1B6CB2]/20'
                : 'text-white/40 hover:text-white/70'
            }`}
          >
            <Icon size={13} />
            {label}
          </button>
        ))}
      </div>

      {/* Mobile App Tab */}
      {tab === 'mobile' && (
        <div className="space-y-5">
          <div className="rounded-2xl bg-[#1A1F2E] border border-white/5 p-6">
            <div className="flex items-start gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0">
                <Smartphone size={18} className="text-[#1B6CB2]" />
              </div>
              <div>
                <h2 className="text-white font-semibold text-base">Field Agent — Mobile App</h2>
                <p className="text-white/40 text-sm mt-0.5">Voice-first. Offline-capable. Built for tradies on the job.</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {MOBILE_STACK.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-white/80 text-sm font-medium">{item.name}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-medium ${TAG_COLORS[item.tag]}`}>{item.tag}</span>
                    </div>
                    <p className="text-white/35 text-xs leading-relaxed">{item.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white/60 text-xs uppercase tracking-widest font-medium mb-3 px-1">Key Screens</h3>
            <div className="grid grid-cols-3 gap-3">
              {MOBILE_SCREENS.map((s, i) => (
                <div key={i} className="rounded-xl bg-[#1A1F2E] border border-white/5 p-4 hover:border-[#1B6CB2]/20 transition-colors">
                  <div className="text-2xl mb-2">{s.icon}</div>
                  <div className="text-white font-semibold text-sm mb-1">{s.name}</div>
                  <p className="text-white/40 text-xs leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* HQ Dashboard Tab */}
      {tab === 'hq' && (
        <div className="space-y-5">
          <div className="rounded-2xl bg-[#1A1F2E] border border-white/5 p-6">
            <div className="flex items-start gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                <Monitor size={18} className="text-blue-400" />
              </div>
              <div>
                <h2 className="text-white font-semibold text-base">HQ Operations — Web Dashboard</h2>
                <p className="text-white/40 text-sm mt-0.5">Real-time visibility across every job, agent, and relationship.</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {HQ_STACK.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-white/80 text-sm font-medium">{item.name}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-medium ${TAG_COLORS[item.tag]}`}>{item.tag}</span>
                    </div>
                    <p className="text-white/35 text-xs leading-relaxed">{item.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white/60 text-xs uppercase tracking-widest font-medium mb-3 px-1">Key Views</h3>
            <div className="grid grid-cols-2 gap-3">
              {HQ_VIEWS.map((v, i) => (
                <div key={i} className="rounded-xl bg-[#1A1F2E] border border-white/5 p-4 hover:border-[#1B6CB2]/20 transition-colors">
                  <div className="text-2xl mb-2">{v.icon}</div>
                  <div className="text-white font-semibold text-sm mb-1">{v.name}</div>
                  <p className="text-white/40 text-xs leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Integrations Tab */}
      {tab === 'integrations' && (
        <div className="space-y-5">
          <div className="rounded-2xl bg-[#1A1F2E] border border-white/5 p-6">
            <div className="flex items-start gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                <GitBranch size={18} className="text-emerald-400" />
              </div>
              <div>
                <h2 className="text-white font-semibold text-base">Integration Layer</h2>
                <p className="text-white/40 text-sm mt-0.5">Agents plug into your existing stack — nothing needs to be replaced on day one.</p>
              </div>
            </div>

            {/* Central hub diagram */}
            <div className="relative rounded-xl bg-white/[0.02] border border-white/5 p-6 mb-4">
              <div className="flex flex-col items-center mb-6">
                <div className="px-4 py-2 rounded-lg bg-[#1B6CB2]/10 border border-[#1B6CB2]/30 text-[#1B6CB2] text-sm font-semibold">
                  Agent Orchestration Layer
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {INTEGRATIONS.map((int, i) => (
                  <div key={i} className="flex items-center gap-4 p-3.5 rounded-lg bg-[#1A1F2E] border border-white/5 hover:border-white/10 transition-colors">
                    <div className={`text-base font-mono font-bold flex-shrink-0 w-6 text-center ${int.color}`}>{int.dir}</div>
                    <div className="flex-1 min-w-0">
                      <div className={`font-semibold text-sm ${int.color} mb-0.5`}>{int.name}</div>
                      <div className="text-white/40 text-xs leading-relaxed">{int.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg bg-white/[0.02] border border-white/5 p-4">
              <p className="text-white/40 text-xs leading-relaxed">
                <span className="text-white/60 font-medium">Integration approach: </span>
                All integrations use standard API protocols — no custom middleware, no vendor lock-in.
                Your existing work order system stays as the source of truth. Agents read from it, write back to it,
                and enhance it — but never replace it. Rollback is always possible.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
