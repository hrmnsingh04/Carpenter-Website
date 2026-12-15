import type { ReactNode } from "react"
import { motion } from "framer-motion"
import { EASE } from "../../lib/motion"

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

/** Fades content up once when it scrolls into view. */
export default function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
