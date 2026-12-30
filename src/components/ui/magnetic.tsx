import { motion, useMotionValue, useSpring } from "framer-motion"
import { useRef, type PointerEvent, type ReactNode } from "react"

interface MagneticProps {
  children: ReactNode
  intensity?: number
  range?: number
  className?: string
}

export function Magnetic({
  children,
  intensity = 0.28,
  range = 90,
  className,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = ref.current
    if (!node) return

    const rect = node.getBoundingClientRect()
    const offsetX = event.clientX - (rect.left + rect.width / 2)
    const offsetY = event.clientY - (rect.top + rect.height / 2)
    const distance = Math.hypot(offsetX, offsetY)

    if (distance < range) {
      x.set(offsetX * intensity)
      y.set(offsetY * intensity)
    }
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  )
}
