import { motion } from 'framer-motion'
import { NAME_START, SWEEP_START } from '../timing.js'

const WORDS = ['IQBAL', 'QURESHI']

export default function NameReveal({ reduced }) {
  let n = 0
  return (
    <h1 className="name" aria-label="Iqbal Qureshi">
      {WORDS.map((word, wi) => (
        <span className="word" key={word} aria-hidden="true">
          {[...word].map((ch) => {
            const i = n++
            return (
              <span className="mask" key={i}>
                {reduced ? (
                  // Reduced motion: whole name fades in together, no movement or blur.
                  <motion.span className="char" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}>{ch}</motion.span>
                ) : (
                  <motion.span className="char"
                    initial={{ y: '115%', rotateX: -80, opacity: 0, filter: 'blur(8px)' }}
                    animate={{ y: '0%', rotateX: 0, opacity: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 1.25, delay: NAME_START + i * 0.07 + wi * 0.1, ease: [0.16, 1, 0.3, 1] }}>
                    {ch}
                  </motion.span>
                )}
              </span>
            )
          })}
        </span>
      ))}
      {!reduced && (
        <motion.span className="sweep" aria-hidden="true"
          initial={{ x: '-130%', opacity: 0 }} animate={{ x: '130%', opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2, delay: SWEEP_START, ease: [0.4, 0, 0.2, 1] }} />
      )}
    </h1>
  )
}
