import { useState } from 'react'
import MapBackground from './components/MapBackground'
import TopBar from './components/TopBar'
import IconRail from './components/IconRail'
import ContentPanel from './components/ContentPanel'
import RolloutPanel from './components/RolloutPanel'
import RolloutPlan from './components/sections/RolloutPlan'
import EcosystemMap from './components/sections/EcosystemMap'
import WorkOrderFlow from './components/sections/WorkOrderFlow'
import FeedbackLoop from './components/sections/FeedbackLoop'
import TechStack from './components/sections/TechStack'

export const SECTIONS = [
  { id: 'ecosystem',  label: 'Ecosystem Map',   num: '02', icon: 'network'   },
  { id: 'workorder',  label: 'Work Order Flow', num: '03', icon: 'flow'      },
  { id: 'feedback',   label: 'Feedback Loop',   num: '04', icon: 'loop'      },
  { id: 'techstack',  label: 'Tech Stack',      num: '05', icon: 'layers'    },
]

function getSectionContent(id) {
  switch (id) {
    case 'ecosystem': return <EcosystemMap />
    case 'workorder': return <WorkOrderFlow />
    case 'feedback':  return <FeedbackLoop />
    case 'techstack': return <TechStack />
    default:          return null
  }
}

export default function App() {
  const [activeSection, setActiveSection]     = useState(null)
  const [rolloutOpen, setRolloutOpen]         = useState(false)
  const [sidebarExpanded, setSidebarExpanded] = useState(false)

  const handleSectionSelect = (id) => {
    setActiveSection(prev => prev === id ? null : id)
  }

  const ICON_RAIL_W = sidebarExpanded ? 200 : 56

  return (
    <div className="w-screen h-screen relative overflow-hidden bg-[#0A0E14]">
      {/* ── Map fills everything ── */}
      <MapBackground />

      {/* ── Subtle dark vignette over map ── */}
      <div className="absolute inset-0 pointer-events-none z-[1]"
        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)' }} />

      {/* ── Top bar ── */}
      <TopBar
        rolloutOpen={rolloutOpen}
        onToggleRollout={() => setRolloutOpen(o => !o)}
      />

      {/* ── Icon rail sidebar ── */}
      <IconRail
        sections={SECTIONS}
        active={activeSection}
        expanded={sidebarExpanded}
        onToggleExpand={() => setSidebarExpanded(e => !e)}
        onSelect={handleSectionSelect}
      />

      {/* ── Left content panel ── */}
      {activeSection && (
        <ContentPanel
          key={activeSection}
          offsetLeft={ICON_RAIL_W}
          onClose={() => setActiveSection(null)}
          title={SECTIONS.find(s => s.id === activeSection)?.label}
          num={SECTIONS.find(s => s.id === activeSection)?.num}
        >
          {getSectionContent(activeSection)}
        </ContentPanel>
      )}

      {/* ── Right panel — Rollout Plan ── */}
      {rolloutOpen && (
        <RolloutPanel onClose={() => setRolloutOpen(false)} />
      )}
    </div>
  )
}
