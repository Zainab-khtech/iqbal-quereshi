import { motion, useTransform } from 'framer-motion'

const RIBBONS = [
  { d: 'M-200 760 C 150 520, 420 900, 760 520 S 1250 160, 1700 360', w: 46, g: 'a', delay: 0.2 },
  { d: 'M-200 300 C 220 120, 520 520, 860 330 S 1280 640, 1700 480', w: 26, g: 'b', delay: 0.7 },
  { d: 'M-200 560 C 260 700, 560 240, 900 420 S 1300 800, 1700 700', w: 14, g: 'a', delay: 1.1 },
]

export default function Ribbons({ pointer, reduced }) {
  const px = useTransform(pointer.x, (v) => v * -46)
  const py = useTransform(pointer.y, (v) => v * -30)
  return (
    <motion.svg className="ribbons" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"
      aria-hidden="true" focusable="false" style={{ x: px, y: py }}>
      <defs>
        <linearGradient id="rg-a" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F3F5F8" stopOpacity="0" />
          <stop offset="0.35" stopColor="#F3F5F8" stopOpacity="0.85" />
          <stop offset="0.55" stopColor="#6DAEFF" stopOpacity="0.7" />
          <stop offset="1" stopColor="#9B8CFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="rg-b" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#9B8CFF" stopOpacity="0" />
          <stop offset="0.5" stopColor="#9B8CFF" stopOpacity="0.65" />
          <stop offset="0.75" stopColor="#F3F5F8" stopOpacity="0.8" />
          <stop offset="1" stopColor="#6DAEFF" stopOpacity="0" />
        </linearGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="1.2" /></filter>
      </defs>
      {RIBBONS.map((r, i) => {
        const opacity = i === 0 ? 0.55 : 0.4
        return reduced ? (
          // Reduced motion: no drawing, no drifting — a quiet fade only.
          <motion.path key={i} d={r.d} fill="none" stroke={`url(#rg-${r.g})`} strokeWidth={r.w}
            strokeLinecap="round" filter="url(#soft)"
            initial={{ opacity: 0 }} animate={{ opacity }} transition={{ duration: 0.6 }} />
        ) : (
          <motion.path key={i} d={r.d} fill="none" stroke={`url(#rg-${r.g})`} strokeWidth={r.w}
            strokeLinecap="round" filter="url(#soft)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity, y: [0, i % 2 ? -14 : 14, 0] }}
            transition={{
              pathLength: { duration: 2.8, delay: r.delay, ease: [0.65, 0, 0.35, 1] },
              opacity: { duration: 1.6, delay: r.delay },
              y: { duration: 11 + i * 3, repeat: Infinity, ease: 'easeInOut', delay: 3 },
            }} />
        )
      })}
    </motion.svg>
  )
}
