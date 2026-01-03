"use client"

import type React from "react"
import { Copy } from "lucide-react"

interface CouponCardProps {
  code: string
  value: string
  accentColor: string
  description: string
  onAction: () => void
  actionLabel?: string
  logo?: React.ReactNode
}

export function CouponCard({
  code,
  value,
  accentColor,
  description,
  onAction,
  actionLabel = "Copy",
  logo,
}: CouponCardProps) {
  return (
    <div className="flex border border-neutral-100 rounded-lg overflow-hidden bg-white shadow-sm group transition-all">
      <div className={`${accentColor} w-14 flex items-center justify-center p-2 relative overflow-hidden shrink-0`}>
        <div className="absolute top-0 bottom-0 right-0 w-2 flex flex-col justify-around py-0.5">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="w-3 h-3 rounded-full bg-white -mr-1.5" />
          ))}
        </div>
        <span className="text-white font-bold whitespace-nowrap -rotate-90 text-[16px] tracking-wide uppercase">
          {value}
        </span>
      </div>
      <div className="flex-1 p-5 pl-4 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            {logo && <div className="shrink-0">{logo}</div>}
            <h3 className="font-bold text-[13px] text-neutral-900 tracking-tight">{code}</h3>
          </div>
          <button
            onClick={onAction}
            className={`flex items-center gap-1.5 text-[11px] font-bold transition-colors ${
              actionLabel === "Collect" ? "text-[#8B4513]" : "text-[#B36B3F]"
            }`}
          >
            {actionLabel === "Copy" && <Copy className="w-3 h-3" />}
            {actionLabel}
          </button>
        </div>
        <p className="text-[11px] text-neutral-500 leading-normal mb-4 flex-1">{description}</p>
        <button className="text-[11px] font-bold text-neutral-900 border-b border-neutral-900 w-fit pb-0.5 self-start hover:text-[#B36B3F] hover:border-[#B36B3F] transition-all">
          Read more
        </button>
      </div>
    </div>
  )
}
