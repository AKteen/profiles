import { motion } from "framer-motion"
import {
  Activity,
  Code2,
  Globe,
  Link2,
  PersonStanding,
} from "lucide-react"

import { AuroraBackground } from "@/components/ui/aurora-background"
import { LinkRow } from "@/components/ui/link-row"
import { TextReveal } from "@/components/ui/text-reveal"

const links = [
  {
    id: "linkedin-link",
    href: "https://www.linkedin.com/in/aditya-k-92911b1b9?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    label: "LinkedIn",
    hint: "Work and experience",
    icon: Link2,
  },
  {
    id: "github-link",
    href: "https://github.com/AKteen",
    label: "GitHub",
    hint: "Code and projects",
    icon: Code2,
  },
  {
    id: "portfolio-link",
    href: "https://newportfolio-jade-six.vercel.app/",
    label: "Portfolio",
    hint: "Selected work",
    icon: Globe,
  },
  {
    id: "strava-link",
    href: "https://strava.app.link/sK6dxaM983b",
    label: "Strava",
    hint: "Training log",
    icon: Activity,
  },
  {
    id: "instagram-link",
    href: "https://www.instagram.com/recklessabundant?igsh=MWVlM2ozZWt2dHB3Mg==",
    label: "Running",
    hint: "On the road",
    icon: PersonStanding,
  },
]

const LinksPage = () => {
  return (
    <AuroraBackground className="h-dvh overflow-y-auto bg-white text-[var(--ink)]">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 mx-auto flex min-h-full w-full max-w-[28rem] flex-col justify-center px-4 py-6 sm:px-5 sm:py-10 [@media(max-height:700px)]:py-4"
      >
        <header className="flex shrink-0 flex-col items-center text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-xs font-medium tracking-[0.08em] text-[var(--ink-soft)] sm:text-sm"
          >
            Software Developer
          </motion.p>
          <h1 className="mt-2.5 text-4xl leading-[0.92] font-semibold tracking-tight text-[var(--name)] sm:mt-4 sm:text-5xl md:text-6xl [@media(max-height:700px)]:mt-2 [@media(max-height:700px)]:text-3xl">
            <TextReveal text="Aditya" delay={0.08} />
            <span className="mt-1 block">
              <TextReveal text="Kulkarni" delay={0.28} />
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="mt-3 max-w-[20rem] text-sm leading-6 text-[var(--ink-soft)] sm:mt-5 sm:max-w-[26rem] sm:text-base sm:leading-7 [@media(max-height:700px)]:mt-2 [@media(max-height:700px)]:text-xs [@media(max-height:700px)]:leading-5"
          >
            I build software and keep a running log. These links cover the work, the projects, and the miles.
          </motion.p>
        </header>

        <nav aria-label="Profile links" className="mt-5 w-full sm:mt-8 [@media(max-height:700px)]:mt-4">
          <ul className="flex w-full flex-col gap-2 sm:gap-2.5">
            {links.map((link, index) => (
              <motion.li
                key={link.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42 + index * 0.07, duration: 0.45 }}
              >
                <LinkRow
                  id={link.id}
                  href={link.href}
                  label={link.label}
                  hint={link.hint}
                  icon={link.icon}
                />
              </motion.li>
            ))}
          </ul>
        </nav>

        <footer className="mt-5 shrink-0 text-center text-xs tracking-[0.18em] text-[var(--ink-soft)] sm:mt-8 [@media(max-height:700px)]:mt-3">
          _alwaysak
        </footer>
      </motion.div>
    </AuroraBackground>
  )
}

export default LinksPage
