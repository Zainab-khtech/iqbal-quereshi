import { motion, useTransform } from 'framer-motion'

const OBJECTS = [
  { kind: 'ring', top: '14%', left: '9%', size: 150, depth: 1.4, delay: 0.3, rot: 18 },
  { kind: 'glass', top: '68%', left: '14%', size: 120, depth: 2.2, delay: 0.9, rot: -24 },
  { kind: 'ring', top: '66%', left: '78%', size: 190, depth: 1, delay: 0.6, rot: -12, extra: true },
  { kind: 'glass', top: '15%', left: '76%', size: 140, depth: 2.6, delay: 1.2, rot: 30 },
  { kind: 'glass', top: '42%', left: '88%', size: 74, depth: 3.2, delay: 1.5, rot: 12, extra: true },
  { kind: 'ring', top: '80%', left: '46%', size: 84, depth: 3, delay: 1.8, rot: 40, extra: true },
]

function Obj({ o, pointer, reduced }) {
  const x = useTransform(pointer.x, (v) => v * o.depth * 60)
  const y = useTransform(pointer.y, (v) => v * o.depth * 40)
  // Reduced motion: objects sit in their resting pose and only fade in.
  const rest = { rotateX: 28, rotateY: 34, rotateZ: o.rot }
  return (
    <motion.div className={`obj-wrap${o.extra ? ' extra' : ''}`}
      style={{ top: o.top, left: o.left, width: o.size, height: o.size, x, y }}>
      {reduced ? (
        <motion.div className={`obj obj-${o.kind}`} style={rest}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          <div className="obj-inner" />
        </motion.div>
      ) : (
        <motion.div className={`obj obj-${o.kind}`}
          initial={{ opacity: 0, scale: 0.6, rotateX: 70, rotateY: -60, rotateZ: o.rot }}
          animate={{ opacity: 1, scale: 1, rotateX: [70, 18, 28], rotateY: [-60, 10, 34], rotateZ: o.rot }}
          transition={{ duration: 2.6, delay: o.delay, ease: [0.22, 1, 0.36, 1] }}>
          <motion.div className="obj-inner"
            animate={{ rotateY: [0, 360] }}
            transition={{ duration: 38 + o.depth * 10, repeat: Infinity, ease: 'linear' }} />
        </motion.div>
      )}
    </motion.div>
  )
}

export default function GlassObjects(props) {
  return (
    <div className="objects" aria-hidden="true">
      {OBJECTS.map((o, i) => <Obj key={i} o={o} {...props} />)}
    </div>
  )
}
