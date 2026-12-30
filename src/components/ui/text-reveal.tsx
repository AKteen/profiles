import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

interface TextRevealProps {
  text: string
  className?: string
  delay?: number
}

export function TextReveal({ text, className, delay = 0 }: TextRevealProps) {
  const words = text.split(" ")

  return (
    <span className={cn("inline-flex flex-wrap justify-center gap-x-[0.28em]", className)}>
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`} className="inline-flex overflow-hidden">
          {word.split("").map((letter, letterIndex) => (
            <motion.span
              key={`${letter}-${letterIndex}`}
              initial={{ y: "110%", opacity: 0, filter: "blur(8px)" }}
              animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
              transition={{
                delay: delay + wordIndex * 0.12 + letterIndex * 0.035,
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {letter}
            </motion.span>
          ))}
        </span>
      ))}
    </span>
  )
}
