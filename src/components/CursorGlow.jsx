import { motion, useTransform } from 'framer-motion'

export default function CursorGlow({ pointer }) {
  const x = useTransform(pointer.x, (v) => `${(v + 0.5) * 100}vw`)
  const y = useTransform(pointer.y, (v) => `${(v + 0.5) * 100}vh`)
  return (
    <>
      <motion.div className="glow glow-wide" style={{ left: x, top: y }} aria-hidden="true" />
      <motion.div className="glow glow-core" style={{ left: x, top: y }} aria-hidden="true" />
    </>
  )
}
