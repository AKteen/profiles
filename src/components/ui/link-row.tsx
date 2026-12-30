import type { LucideIcon } from "lucide-react"
import { ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"

interface LinkRowProps {
  id: string
  href: string
  label: string
  hint: string
  icon: LucideIcon
  className?: string
}

export function LinkRow({
  id,
  href,
  label,
  hint,
  icon: Icon,
  className,
}: LinkRowProps) {
  return (
    <a
      id={id}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex items-center gap-3 overflow-hidden rounded-[1.35rem] border border-[var(--line)] bg-white/80 px-3 py-2.5 backdrop-blur-md transition-[border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--ink)]/20 focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-white focus-visible:outline-none sm:gap-4 sm:rounded-[1.75rem] sm:px-4 sm:py-3.5 [@media(max-height:700px)]:py-2",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-left scale-x-0 bg-[var(--ink)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
      />
      <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-xl bg-[var(--paper)] text-[var(--ink)] transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-white/10 group-hover:text-white group-focus-visible:bg-white/10 group-focus-visible:text-white sm:size-11 sm:rounded-2xl [@media(max-height:700px)]:size-8">
        <Icon className="size-3.5 sm:size-4" aria-hidden="true" />
      </span>
      <span className="relative z-10 min-w-0 flex-1 text-left">
        <span className="block text-sm font-medium tracking-tight text-[var(--ink)] transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-white group-focus-visible:text-white sm:text-[0.95rem]">
          {label}
        </span>
        <span className="block text-xs text-[var(--ink-soft)] transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-white/70 group-focus-visible:text-white/70">
          {hint}
        </span>
      </span>
      <ArrowUpRight
        className="relative z-10 size-3.5 shrink-0 text-[var(--ink-soft)] transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white group-focus-visible:text-white sm:size-4"
        aria-hidden="true"
      />
    </a>
  )
}
