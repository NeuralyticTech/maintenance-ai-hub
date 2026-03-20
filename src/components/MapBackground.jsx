import { useState, useEffect, useRef } from 'react'
import { MapContainer, TileLayer, useMap } from 'react-leaflet'
import { X, Clock, Users, Wrench, CheckCircle } from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

const JOBS = [
  { id: 1,  lat: -28.0023, lng: 153.4145, suburb: 'Surfers Paradise',  type: 'emergency', status: 'dispatched', trade: 'Plumbing',    issue: 'Burst pipe — flooding kitchen',      tradie: 'Jake M.',  eta: '9 min',   pm: 'Ray White Surfers' },
  { id: 2,  lat: -28.0712, lng: 153.4388, suburb: 'Mermaid Beach',     type: 'routine',   status: 'on-site',   trade: 'Electrical',   issue: 'RCD tripping intermittently',        tradie: 'Sam T.',   eta: 'On site', pm: 'LJ Hooker Mermaid' },
  { id: 3,  lat: -27.9700, lng: 153.3900, suburb: 'Southport',         type: 'routine',   status: 'dispatched',trade: 'Plumbing',    issue: 'Hot water system replacement',       tradie: 'Chris D.', eta: '22 min',  pm: 'McGrath Southport' },
  { id: 4,  lat: -28.1189, lng: 153.4704, suburb: 'Palm Beach',        type: 'routine',   status: 'complete',  trade: 'Plumbing',    issue: 'Leaking tap — bathroom',             tradie: 'Ben A.',   eta: 'Done',    pm: 'Harcourts Palm Beach' },
  { id: 5,  lat: -28.1480, lng: 153.4680, suburb: 'Currumbin',         type: 'routine',   status: 'pending',   trade: 'Electrical',   issue: 'Smoke alarm replacement × 3',       tradie: '—',        eta: 'TBC',     pm: 'RE/MAX Currumbin' },
  { id: 6,  lat: -27.9280, lng: 153.3650, suburb: 'Runaway Bay',       type: 'routine',   status: 'on-site',   trade: 'Plumbing',    issue: 'Blocked drain — unit 4B',            tradie: 'Tom R.',   eta: 'On site', pm: 'Century 21 GC' },
  { id: 7,  lat: -28.0520, lng: 153.4420, suburb: 'Broadbeach',        type: 'emergency', status: 'dispatched',trade: 'Plumbing',    issue: 'Gas leak — property evacuated',      tradie: 'Dave K.',  eta: '6 min',   pm: 'First National' },
  { id: 8,  lat: -28.0630, lng: 153.3820, suburb: 'Carrara',           type: 'routine',   status: 'complete',  trade: 'Electrical',   issue: 'Power board install',               tradie: 'Alex P.',  eta: 'Done',    pm: 'Raine & Horne' },
  { id: 9,  lat: -27.8950, lng: 153.3480, suburb: 'Coomera',           type: 'routine',   status: 'pending',   trade: 'Plumbing',    issue: 'Annual inspection — 3 units',        tradie: '—',        eta: 'TBC',     pm: 'Century 21 GC' },
  { id: 10, lat: -28.0950, lng: 153.4060, suburb: 'Robina',            type: 'routine',   status: 'on-site',   trade: 'Electrical',   issue: 'Switchboard upgrade',               tradie: 'Liam F.',  eta: 'On site', pm: 'McGrath Robina' },
  { id: 11, lat: -28.0320, lng: 153.4280, suburb: 'Nobby Beach',       type: 'routine',   status: 'dispatched',trade: 'Plumbing',    issue: 'Toilet cistern — constant running',  tradie: 'Jake M.',  eta: '15 min',  pm: 'Harcourts GC' },
  { id: 12, lat: -27.9480, lng: 153.3880, suburb: 'Helensvale',        type: 'routine',   status: 'complete',  trade: 'Plumbing',    issue: 'Shower regrouting + seal',           tradie: 'Ben A.',   eta: 'Done',    pm: 'Ray White Helensvale' },
  { id: 13, lat: -28.0850, lng: 153.4550, suburb: 'Miami',             type: 'routine',   status: 'dispatched',trade: 'Electrical',   issue: 'Exhaust fan install × 2',           tradie: 'Sam T.',   eta: '19 min',  pm: 'Ray White Burleigh' },
  { id: 14, lat: -28.1040, lng: 153.4600, suburb: 'Burleigh Heads',    type: 'routine',   status: 'on-site',   trade: 'Plumbing',    issue: 'Hot water — pressure too low',       tradie: 'Chris D.', eta: 'On site', pm: 'LJ Hooker Burleigh' },
]

const STATUS = {
  emergency: { color: '#ef4444', size: 13, pulse: true },
  dispatched: { color: '#1B6CB2', size: 11, pulse: true },
  'on-site':  { color: '#22c55e', size: 11, pulse: true },
  complete:   { color: '#4b5563', size: 8,  pulse: false },
  pending:    { color: '#d97706', size: 8,  pulse: false },
}

function JobMarkers({ jobs, onSelect, selected }) {
  const map = useMap()
  const markersRef = useRef([])

  useEffect(() => {
    markersRef.current.forEach(m => m.remove())
    markersRef.current = []

    jobs.forEach(job => {
      const cfg = STATUS[job.status === 'pending' ? 'pending' : job.type === 'emergency' ? 'emergency' : job.status] || STATUS.pending
      const isSelected = selected?.id === job.id

      const el = document.createElement('div')
      el.style.cssText = 'position:relative;cursor:pointer;display:flex;align-items:center;justify-content:center;'

      if (cfg.pulse) {
        const r1 = document.createElement('div')
        r1.className = 'job-ripple'
        r1.style.cssText = `position:absolute;border-radius:50%;width:${cfg.size * 2.8}px;height:${cfg.size * 2.8}px;border:1.5px solid ${cfg.color};top:${-cfg.size * 0.9}px;left:${-cfg.size * 0.9}px;`
        const r2 = document.createElement('div')
        r2.className = 'job-ripple-2'
        r2.style.cssText = `position:absolute;border-radius:50%;width:${cfg.size * 2.8}px;height:${cfg.size * 2.8}px;border:1px solid ${cfg.color};top:${-cfg.size * 0.9}px;left:${-cfg.size * 0.9}px;`
        el.appendChild(r1)
        el.appendChild(r2)
      }

      const dot = document.createElement('div')
      dot.className = 'job-dot'
      dot.style.cssText = `width:${cfg.size}px;height:${cfg.size}px;border-radius:50%;background:${cfg.color};border:${isSelected ? '2px' : '1.5px'} solid rgba(255,255,255,${isSelected ? '0.9' : '0.4'});box-shadow:0 0 ${cfg.size + 2}px ${cfg.color}80;`
      el.appendChild(dot)

      const icon = L.divIcon({ html: el, className: '', iconSize: [cfg.size, cfg.size], iconAnchor: [cfg.size / 2, cfg.size / 2] })
      const marker = L.marker([job.lat, job.lng], { icon })
      marker.addTo(map)
      marker.on('click', () => onSelect(job))
      markersRef.current.push(marker)
    })

    return () => { markersRef.current.forEach(m => m.remove()); markersRef.current = [] }
  }, [map, jobs, selected])

  return null
}

export default function MapBackground() {
  const [jobs, setJobs] = useState(JOBS)
  const [selected, setSelected] = useState(null)

  // Simulate live job updates
  useEffect(() => {
    const transitions = { pending: 'dispatched', dispatched: 'on-site', 'on-site': 'complete' }
    const interval = setInterval(() => {
      if (Math.random() > 0.55) {
        setJobs(prev => {
          const copy = [...prev]
          const idx = Math.floor(Math.random() * copy.length)
          const next = transitions[copy[idx].status]
          if (next && copy[idx].type !== 'emergency') {
            copy[idx] = { ...copy[idx], status: next }
          }
          return copy
        })
      }
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const counts = {
    emergency: jobs.filter(j => j.type === 'emergency').length,
    active:    jobs.filter(j => j.status === 'dispatched' || j.status === 'on-site').length,
    complete:  jobs.filter(j => j.status === 'complete').length,
    pending:   jobs.filter(j => j.status === 'pending').length,
  }

  return (
    <>
      {/* Full-screen map */}
      <div className="absolute inset-0 z-0">
        <MapContainer
          center={[-28.02, 153.42]}
          zoom={12}
          style={{ width: '100%', height: '100%' }}
          zoomControl={true}
          attributionControl={false}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            subdomains="abcd"
          />
          <JobMarkers jobs={jobs} onSelect={setSelected} selected={selected} />
        </MapContainer>
      </div>

      {/* Bottom status bar */}
      <div
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 px-5 py-2.5 rounded-2xl"
        style={{ background: 'rgba(10,14,20,0.88)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.07)' }}
      >
        <div className="flex items-center gap-1.5 text-xs">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-red-400 font-bold">{counts.emergency}</span>
          <span className="text-white/30">emergency</span>
        </div>
        <div className="w-px h-3 bg-white/10" />
        <div className="flex items-center gap-1.5 text-xs">
          <div className="w-2 h-2 rounded-full bg-[#1B6CB2]" />
          <span className="text-[#2589D4] font-bold">{counts.active}</span>
          <span className="text-white/30">active</span>
        </div>
        <div className="w-px h-3 bg-white/10" />
        <div className="flex items-center gap-1.5 text-xs">
          <div className="w-2 h-2 rounded-full bg-amber-500" />
          <span className="text-amber-400 font-bold">{counts.pending}</span>
          <span className="text-white/30">pending</span>
        </div>
        <div className="w-px h-3 bg-white/10" />
        <div className="flex items-center gap-1.5 text-xs">
          <div className="w-2 h-2 rounded-full bg-gray-500" />
          <span className="text-white/40 font-bold">{counts.complete}</span>
          <span className="text-white/25">done today</span>
        </div>
        <div className="w-px h-3 bg-white/10" />
        <div className="text-white/20 text-[10px]">{jobs.length} total jobs</div>
      </div>

      {/* Job tooltip */}
      {selected && (
        <div
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-20 w-80 rounded-2xl p-4 section-enter"
          style={{ background: 'rgba(10,14,20,0.95)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                {selected.type === 'emergency' && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 font-bold uppercase">⚡ Emergency</span>
                )}
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-medium ${
                  selected.status === 'on-site'   ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                  selected.status === 'dispatched'? 'bg-[#1B6CB2]/10 text-[#2589D4] border-[#1B6CB2]/20' :
                  selected.status === 'complete'  ? 'bg-white/5 text-white/40 border-white/10' :
                                                    'bg-amber-500/10 text-amber-400 border-amber-500/20'
                }`}>
                  {selected.status === 'on-site' ? 'On Site' : selected.status === 'dispatched' ? 'En Route' : selected.status === 'complete' ? 'Complete' : 'Pending'}
                </span>
              </div>
              <h3 className="text-white font-semibold text-sm">{selected.suburb}</h3>
            </div>
            <button onClick={() => setSelected(null)} className="text-white/25 hover:text-white/60 transition-colors"><X size={13} /></button>
          </div>
          <div className="space-y-1.5 text-xs">
            <div className="flex items-start gap-2"><Wrench size={10} className="text-white/25 mt-0.5 flex-shrink-0" /><span className="text-white/55">{selected.issue}</span></div>
            <div className="flex items-center gap-2"><Users size={10} className="text-white/25" /><span className="text-white/35">Tradie:</span><span className="text-white/60">{selected.tradie}</span></div>
            <div className="flex items-center gap-2"><Clock size={10} className="text-white/25" /><span className="text-white/35">ETA:</span><span className="text-[#2589D4] font-medium">{selected.eta}</span></div>
            <div className="flex items-center gap-2"><CheckCircle size={10} className="text-white/25" /><span className="text-white/35">PM:</span><span className="text-white/50">{selected.pm}</span></div>
          </div>
          <div className="mt-3 pt-3 border-t border-white/5 text-[10px] text-white/30 font-mono leading-relaxed">
            {selected.status === 'dispatched' && '↳ PM notified · ETA sent to tenant · Tradie briefed'}
            {selected.status === 'on-site'    && '↳ Check-in confirmed · Compliance checklist active'}
            {selected.status === 'complete'   && '↳ Invoice sent · PM report delivered · Survey sent'}
            {selected.status === 'pending'    && '↳ Triage complete · Awaiting tradie assignment'}
          </div>
        </div>
      )}
    </>
  )
}
