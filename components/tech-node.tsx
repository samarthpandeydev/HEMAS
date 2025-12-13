"use client"

import { motion } from "framer-motion"

interface TechNodeProps {
  icon: React.ReactNode
  position: string
  size?: "sm" | "md" | "lg"
  glow?: boolean
  label?: string
}

export function TechNode({
  icon,
  position,
  size = "md",
  glow = false,
  label,
}: TechNodeProps) {
  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  }

  const baseClasses = "absolute flex flex-col items-center justify-center rounded-full";
  const sizeClass = sizeClasses[size];

  return (
    <motion.div
      className={`${baseClasses} ${sizeClass} ${position}`}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.5,
        delay: Math.random() * 1.5,
        ease: "easeInOut",
      }}
    >
      {glow && (
        <div
          className={`absolute -inset-2 rounded-full bg-indigo-500/20 blur-lg animate-pulse`}
        />
      )}
      <div className="relative z-10">{icon}</div>
      {label && (
        <span className="absolute -bottom-5 text-xs text-neutral-400">
          {label}
        </span>
      )}
    </motion.div>
  )
}
