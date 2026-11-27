interface StatsCardsProps {
  memories: number
  channels: number
  integrations: number
}

export function StatsCards({ memories, channels, integrations }: StatsCardsProps) {
  const stats = [
    { 
      label: "Total Memories", 
      value: memories.toLocaleString(), 
      change: "+12.5%"
    },
    { 
      label: "Active Channels", 
      value: channels.toString(), 
      change: "+4.2%"
    },
    { 
      label: "Integrations", 
      value: integrations.toString(), 
      change: "Steady"
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {stats.map((s) => (
        <div 
          key={s.label} 
          className="p-5 border border-[#e5e5e5] rounded-lg"
        >
          <p className="text-[13px] text-[#737373] mb-1">{s.label}</p>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-semibold text-[#171717]">{s.value}</p>
            <span className="text-[12px] text-[#737373]">{s.change}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
