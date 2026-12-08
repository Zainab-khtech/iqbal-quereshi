import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion, usePointer } from './hooks.js'
import { RULE_START, RULE_DURATION, FULL_DURATION_MS, REDUCED_DURATION_MS } from './timing.js'
import Ribbons from './components/Ribbons.jsx'
import GlassObjects from './components/GlassObjects.jsx'
import CursorGlow from './components/CursorGlow.jsx'
import NameReveal from './components/NameReveal.jsx'

export default function App() {
  const reduced = useReducedMotion()
  const pointer = usePointer(reduced)
  const [run, setRun] = useState(0)
  const [done, setDone] = useState(false)
  const stageRef = useRef(null)
  const shared = { pointer, reduced }

  // The sequence "finishes" on a timer (not an animation callback) so it behaves the
  // same with or without reduced motion, and a fast replay never leaves stale state.
  useEffect(() => {
    setDone(false)
    const id = setTimeout(() => setDone(true), reduced ? REDUCED_DURATION_MS : FULL_DURATION_MS)
    return () => clearTimeout(id)
  }, [run, reduced])

  const replay = () => {
    if (!done) return
    stageRef.current?.focus({ preventScroll: true }) // button is hidden while playing; keep focus in the page
    setRun((r) => r + 1)
  }

  return (
    <main className="stage" ref={stageRef} tabIndex={-1}>
      <div className="vignette" aria-hidden="true" />
      <CursorGlow pointer={pointer} />
      {/* Changing `key` remounts the whole scene, restarting every animation from frame zero. */}
      <div className="scene" key={run}>
        <motion.div className="atmos" aria-hidden="true"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduced ? 0.6 : 3 }} />
        <GlassObjects {...shared} />
        <Ribbons {...shared} />
        <div className="center">
          <NameReveal reduced={reduced} />
          <motion.div className="rule" aria-hidden="true"
            initial={reduced ? { opacity: 0 } : { scaleX: 0, opacity: 0 }}
            animate={reduced ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
            transition={reduced ? { duration: 0.6 } : { duration: RULE_DURATION, delay: RULE_START, ease: [0.16, 1, 0.3, 1] }} />
        </div>
      </div>
      <motion.button type="button" className="replay" onClick={replay}
        aria-label="Replay intro" aria-hidden={!done} disabled={!done} tabIndex={done ? 0 : -1}
        initial={false} animate={{ opacity: done ? 1 : 0, y: done || reduced ? 0 : 8 }}
        transition={{ duration: reduced ? 0.2 : 0.6 }}>
        Replay
      </motion.button>
    </main>
  )
}
