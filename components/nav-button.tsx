"use client"

import type React from "react"

interface NavButtonProps {
  icon: React.ReactNode
  label: string
  active?: boolean
}

export function NavButton({ icon, label, active = false }: NavButtonProps) {
  return (
    <button
      className={`flex flex-col items-center gap-1.5 transition-colors ${
        active ? "text-[#CD853F]" : "text-neutral-400 hover:text-neutral-600"
      }`}
    >
      {icon}
      <span className="text-[10px] font-bold tracking-tight">{label}</span>
    </button>
  )
}
