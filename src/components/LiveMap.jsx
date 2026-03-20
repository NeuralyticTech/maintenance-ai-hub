import { useState, useEffect, useRef } from 'react'
import { MapContainer, TileLayer, useMap } from 'react-leaflet'
import { X, Zap, Clock, CheckCircle, AlertTriangle, Wrench, Users } from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Gold Coast job locations (real suburb coordinates)
const INITIAL_JOBS = [
  { id: 1, lat: -28.0167, lng: 153.4000, suburb: 'Surfers Paradise', type: 'Emergency', status: 'dispatched', trade: 'Plumbing', issue: 'Burst pipe — flooding kitchen', tradie: 'Jake M.', eta: '12 min', pm: 'Ray White Surfers' },
  { id: 2, lat: -28.0850, lng: 153.4300, suburb: 'Mermaid Beach', type: 'Routine', status: 'on-site', trade: 'Electrical', issue: 'RCD tripping intermittently', tradie: 'Sam T.', eta: 'On site', pm: 'LJ Hooker Mermaid' },
  { id: 3, lat: -27.9833, lng: 153.3833, suburb: 'Southport', type: 'Routine', status: 'dispatched', trade: 'Plumbing', issue: 'Hot water system replacement', tradie: 'Chris D.', eta: '25 min', pm: 'McGrath Southport' },
  { id: 4, lat: -28.1189, lng: 153.4704, suburb: 'Palm Beach', type: 'Routine', status: 'complete', trade: 'Plumbing', issue: 'Leaking tap — bathroom', tradie: 'Ben A.', eta: 'Done', pm: 'Harcourts Palm Beach' },
  { id: 5, lat: -28.1500, lng: 153.4700, suburb: 'Currumbin', type: 'Routine', status: 'pending', trade: 'Electrical', issue: 'Smoke alarm replacement', tradie: 'Unassigned', eta: 'TBC', pm: 'RE/MAX Currumbin' },
  { id: 6, lat: -27.9333, lng: 153.3667, suburb: 'Runaway Bay', type: 'Routine', status: 'on-site', trade: 'Plumbing', issue: 'Blocked drain — unit 4B', tradie: 'Tom R.', eta: 'On site', pm: 'Century 21 Gold Coast' },
  { id: 7, lat: -28.0500, lng: 153.4500, suburb: 'Broadbeach', type: 'Emergency', status: 'dispatched', trade: 'Plumbing', issue: 'Gas leak detected — evacuated', tradie: 'Dave K.', eta: '8 min', pm: 'First National' },
  { id: 8, lat: -28.0700, lng: 153.3800, suburb: 'Carrara', type: 'Routine', status: 'complete', trade: 'Electrical', issue: 'Power board install', tradie: 'Alex P.', eta: 'Done', pm: 'Raine & Horne' },
  { id: 9, lat: -27.9000, lng: 153.3500, suburb: 'Coomera', type: 'Routine', status: 'pending', trade: 'Plumbing', issue: 'Annual inspection — 3 units', tradie: 'Unassigned', eta: 'TBC', pm: 'Century 21 Gold Coast' },
  { id: 10, lat: -28.1000, lng: 153.4100, suburb: 'Robina', type: 'Routine', status: 'on-site', trade: 'Electrical', issue: 'Switchboard upgrade', tradie: 'Liam F.', eta: 'On site', pm: 'McGrath Robina' },
  { id: 11, lat: -28.0300, lng: 153.4200, suburb: 'Nobby Beach', type: 'Routine', status: 'dispatched', trade: 'Plumbing', issue: 'Toilet cistern — constant running', tradie: 'Jake M.', eta: '18 min', pm: 'Harcourts Nobby Beach' },
  { id: 12, lat: -27.9500, lng: 153.3900, suburb: 'Helensvale', type: 'Routine', status: 'complete', trade: 'Plumbing', issue: 'Shower regrouting + seal', tradie: 'Ben A.', eta: 'Done', pm: 'Ray White Helensvale' },
]

const STATUS_CONFIG = {
  emergency: { color: '#ef4444', label: 'Emergency', pulse: true, size: 14, rippleColor: 'rgba(239,68,68,0.4)' },
  dispatched: { color: '#E8500A', label: 'En Route', pulse: true, size: 12, rippleColor: 'rgba(232,80,10,0.4)' },
  'on-site': { color: '#22c55e', label: 'On Site', pulse: true, size: 12, rippleColor: 'rgba(34,197,94,0.4)' },
  complete: { color: '#6b7280', label: 'Complete', pulse: false, size: 10, rippleColor: 'rgba(107,114,128,0.3)' },
  pending: { color: '#f59e0b', label: 'Pending', pulse: false, size: 10, rippleColor: 'rgba(245,158,11,0.3)' },
}

const TRADIES = [
  { name: 'Jake M.', trade: 'Plumber', status: 'on-job', jobs: 3 },
  { name: 'Sam T.', trade: 'Electrician', status: 'on-job', jobs: 2 },
  { name: 'Chris D.', trade: 'Plumber', status: 'en-route', jobs: 2 },
  { name: 'Ben A.', trade: 'Plumber', status: 'available', jobs: 1 },
  { name: 'Tom R.', trade: 'Plumber', status: 'on-job', jobs: 2 },
  { name: 'Dave K.', trade: 'Plumber', status: 'en-route', jobs: 1 },
  { name: 'Alex P.', trade: 'Electrician', status: 'available', jobs: 1 },
  { name: 'Liam F.', trade: 'Electrician', status: 'on-job', jobs: 2 },
]

function JobDot({ job, onClick, selected }) {
  const map = useMap()
  const markerRef = useRef(null)
  const [, forceUpdate] = useState(0)

  const statusKey = job.type === 'Emergency' ? 'emergency' : job.status
  const config = STATUS_CONFIG[statusKey] || STATUS_CONFIG.pending

  useEffect(() => {
    if (!map) return

    const el = document.createElement('div')
    el.style.cssText = `position:relative;cursor:pointer;`

    // Ripple rings
    if (config.pulse) {
      const r1 = document.createElement('div')
      r1.style.cssText = `position:absolute;border-radius:50%;border:2px solid ${config.rippleColor};animation:ripple 2s ease-out infinite;width:${config.size * 2.5}px;height:${config.size * 2.5}px;top:${-config.size * 0.75}px;left:${-config.size * 0.75}px;`
      const r2 = document.createElement('div')
      r2.style.cssText = `position:absolute;border-radius:50%;border:1.5px solid ${config.rippleColor};animation:ripple 2s ease-out infinite 0.7s;width:${config.size * 2.5}px;height:${config.size * 2.5}px;top:${-config.size * 0.75}px;left:${-config.size * 0.75}px;`
      el.appendChild(r1)
      el.appendChild(r2)
    }

    // Core dot
    const dot = document.createElement('div')
    dot.style.cssText = `width:${config.size}px;height:${config.size}px;border-radius:50%;background:${config.color};border:2px solid white;box-shadow:0 0 ${config.size}px ${config.color}80;animation:${config.pulse ? 'jobPulse 2s ease-in-out infinite' : 'none'};`
    el.appendChild(dot)

    // Selection ring
    if (selected) {
      const ring = document.createElement('div')
      ring.style.cssText = `position:absolute;border-radius:50%;border:2px solid ${config.color};width:${config.size + 10}px;height:${config.size + 10}px;top:${-5}px;left:${-5}px;`
      el.appendChild(ring)
    }

    const icon = L.divIcon({ html: el, className: '', iconSize: [config.size, config.size], iconAnchor: [config.size / 2, config.size / 2] })
    const marker = L.marker([job.lat, job.lng], { icon })
    marker.addTo(map)
    marker.on('click', () => onClick(job))
    markerRef.current = marker

    return () => { marker.remove() }
  }, [map, job, selected, config])

  return null
}

export default function LiveMap({ onClose }) {
  const [selectedJob, setSelectedJob] = useState(null)
  const [jobs, setJobs] = useState(INITIAL_JOBS)
  const [tick, setTick] = useState(0)

  // Simulate live activity
  useEffect(() => {
    const interval = setInterval(() => {
      setTick(t => t + 1)
      // Occasionally update a random job's status
      if (Math.random() > 0.6) {
        setJobs(prev => {
          const copy = [...prev]
          const idx = Math.floor(Math.random() * copy.length)
          const transitions = { pending: 'dispatched', dispatched: 'on-site', 'on-site': 'complete' }
          const next = transitions[copy[idx].status]
          if (next) copy[idx] = { ...copy[idx], status: next }
          return copy
        })
      }
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const counts = {
    emergency: jobs.filter(j => j.type === 'Emergency').length,
    dispatched: jobs.filter(j => j.status === 'dispatched').length,
    onSite: jobs.filter(j => j.status === 'on-site').length,
    complete: jobs.filter(j => j.status === 'complete').length,
    pending: jobs.filter(j => j.status === 'pending').length,
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl h-[90vh] bg-[#0F1117] rounded-2xl border border-white/10 overflow-hidden flex flex-col shadow-2xl">
        {/* Map Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/5 bg-[#1A1F2E]">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#E8500A] animate-pulse" />
              <span className="text-white font-semibold text-sm">Live Ops — Field Demo</span>
            </div>
            <span className="text-white/20 text-xs">·</span>
            <span className="text-white/40 text-xs">{jobs.length} active work orders</span>
          </div>

          {/* Status pills */}
          <div className="flex items-center gap-2">
            {[
              { label: 'Emergency', count: counts.emergency, color: 'text-red-400 bg-red-500/10 border-red-500/20' },
              { label: 'En Route', count: counts.dispatched, color: 'text-[#E8500A] bg-orange-500/10 border-orange-500/20' },
              { label: 'On Site', count: counts.onSite, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
              { label: 'Pending', count: counts.pending, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
              { label: 'Done', count: counts.complete, color: 'text-white/40 bg-white/5 border-white/10' },
            ].map((s, i) => (
              <div key={i} className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${s.color}`}>
                <span className="font-bold">{s.count}</span>
                <span className="opacity-70">{s.label}</span>
              </div>
            ))}
          </div>

          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white/70 transition-all">
            <X size={15} />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Map */}
          <div className="flex-1 relative">
            <MapContainer
              center={[-28.0167, 153.4000]}
              zoom={11}
              style={{ width: '100%', height: '100%' }}
              zoomControl={false}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution=""
              />
              {jobs.map(job => (
                <JobDot
                  key={`${job.id}-${job.status}`}
                  job={job}
                  onClick={setSelectedJob}
                  selected={selectedJob?.id === job.id}
                />
              ))}
            </MapContainer>

            {/* Map legend */}
            <div className="absolute bottom-4 left-4 bg-[#1A1F2E]/90 backdrop-blur-sm border border-white/10 rounded-xl p-3 text-xs space-y-1.5">
              {[
                { color: '#ef4444', label: 'Emergency', pulse: true },
                { color: '#E8500A', label: 'En Route', pulse: true },
                { color: '#22c55e', label: 'On Site', pulse: true },
                { color: '#f59e0b', label: 'Pending', pulse: false },
                { color: '#6b7280', label: 'Complete', pulse: false },
              ].map((l, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="relative flex items-center justify-center w-4 h-4">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ background: l.color, boxShadow: `0 0 6px ${l.color}` }}
                    />
                  </div>
                  <span className="text-white/50">{l.label}</span>
                </div>
              ))}
            </div>

            {/* Job detail popup */}
            {selectedJob && (
              <div className="absolute top-4 left-4 right-4 md:left-auto md:right-4 md:w-80 bg-[#1A1F2E]/95 backdrop-blur-sm border border-white/10 rounded-xl p-4 slide-panel shadow-xl">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {selectedJob.type === 'Emergency' && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 font-bold uppercase">Emergency</span>
                      )}
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium border ${
                        selectedJob.status === 'on-site' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        selectedJob.status === 'dispatched' ? 'bg-orange-500/10 text-[#E8500A] border-orange-500/20' :
                        selectedJob.status === 'complete' ? 'bg-white/5 text-white/40 border-white/10' :
                        'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}>
                        {selectedJob.status === 'on-site' ? 'On Site' : selectedJob.status === 'dispatched' ? 'En Route' : selectedJob.status === 'complete' ? 'Complete' : 'Pending'}
                      </span>
                    </div>
                    <h3 className="text-white font-semibold text-sm">{selectedJob.suburb}</h3>
                  </div>
                  <button onClick={() => setSelectedJob(null)} className="text-white/30 hover:text-white/60">
                    <X size={13} />
                  </button>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2">
                    <Wrench size={11} className="text-white/30 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-white/30">Issue: </span>
                      <span className="text-white/70">{selectedJob.issue}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={11} className="text-white/30" />
                    <span className="text-white/30">Tradie: </span>
                    <span className="text-white/70">{selectedJob.tradie}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={11} className="text-white/30" />
                    <span className="text-white/30">ETA: </span>
                    <span className="text-[#E8500A] font-medium">{selectedJob.eta}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={11} className="text-white/30" />
                    <span className="text-white/30">PM Agency: </span>
                    <span className="text-white/60">{selectedJob.pm}</span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-white/5">
                  <div className="text-[10px] text-white/25 mb-1.5">Agent Activity</div>
                  <div className="text-[11px] text-white/50 leading-relaxed bg-white/[0.02] rounded-lg p-2 font-mono">
                    {selectedJob.status === 'dispatched' && `↳ PM notified · ETA sent to tenant · Tradie briefed`}
                    {selectedJob.status === 'on-site' && `↳ Check-in confirmed · Compliance checklist active`}
                    {selectedJob.status === 'complete' && `↳ Invoice sent · PM report delivered · Feedback survey sent`}
                    {selectedJob.status === 'pending' && `↳ Triage complete · Awaiting tradie assignment`}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right panel — Tradie list */}
          <div className="w-60 flex-shrink-0 border-l border-white/5 bg-[#1A1F2E] flex flex-col">
            <div className="px-4 py-3 border-b border-white/5">
              <div className="flex items-center justify-between mb-1">
                <span className="text-white/60 text-xs font-semibold uppercase tracking-widest">Team</span>
                <span className="text-[#E8500A] text-xs font-bold">{TRADIES.length} tradies</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/30 mt-2">
                <div className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />On job</div>
                <div className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-[#E8500A]" />En route</div>
                <div className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-white/20" />Avail</div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scroll p-3 space-y-2">
              {TRADIES.map((t, i) => (
                <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors">
                  <div className="relative">
                    <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/60 text-xs font-bold flex-shrink-0">
                      {t.name.split(' ')[0][0]}{t.name.split(' ')[1][0]}
                    </div>
                    <div className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border border-[#1A1F2E] ${
                      t.status === 'on-job' ? 'bg-emerald-400' :
                      t.status === 'en-route' ? 'bg-[#E8500A]' : 'bg-white/30'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-white/80 text-xs font-medium truncate">{t.name}</div>
                    <div className="text-white/30 text-[10px]">{t.trade}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-[#E8500A] text-xs font-bold">{t.jobs}</div>
                    <div className="text-white/25 text-[9px]">jobs</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Queue stats */}
            <div className="px-4 py-3 border-t border-white/5 space-y-2">
              <div className="text-white/30 text-[10px] uppercase tracking-widest font-medium mb-2">Queue</div>
              <div className="flex justify-between text-xs">
                <span className="text-white/40">In queue</span>
                <span className="text-amber-400 font-bold">{counts.pending + counts.dispatched}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/40">Active on site</span>
                <span className="text-emerald-400 font-bold">{counts.onSite}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/40">Completed today</span>
                <span className="text-white/50 font-bold">{counts.complete}</span>
              </div>
              <div className="flex justify-between text-xs mt-1 pt-2 border-t border-white/5">
                <span className="text-white/40">⚡ Emergency</span>
                <span className="text-red-400 font-bold animate-pulse">{counts.emergency}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
