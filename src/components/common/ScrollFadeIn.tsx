import React from "react"
import { motion } from "framer-motion"

interface ScrollFadeInProps {
  children: React.ReactNode
  delay?: number
  duration?: number
  direction?: "up" | "down" | "left" | "right" | "none"
  distance?: number
  className?: string
  once?: boolean
}

export const ScrollFadeIn: React.FC<ScrollFadeInProps> = ({
  children,
  delay = 0,
  duration = 0.6,
  direction = "up",
  distance = 24,
  className = "",
  once = true,
}) => {
  const getInitialOffsets = () => {
    switch (direction) {
      case "up":
        return { y: distance, x: 0 }
      case "down":
        return { y: -distance, x: 0 }
      case "left":
        return { x: distance, y: 0 }
      case "right":
        return { x: -distance, y: 0 }
      case "none":
        return { x: 0, y: 0 }
    }
  }

  const offsets = getInitialOffsets()

  return (
    <motion.div
      initial={{ opacity: 0, ...offsets }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, margin: "-60px" }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1], // fluid cubic bezier
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default ScrollFadeIn
