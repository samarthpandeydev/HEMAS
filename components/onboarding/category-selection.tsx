"use client";

import { useState } from "react";
import { Globe, Headphones, Scale, Landmark, HeartPulse, Code } from "lucide-react";

const categories = [
    { id: "personal", icon: Globe, title: "Personal Assistant", desc: "AI assistants that remember user preferences and context" },
    { id: "support", icon: Headphones, title: "Customer Support", desc: "Support agents with verified solutions and documentation" },
    { id: "legal", icon: Scale, title: "Legal Assistant", desc: "Focus on precedents and current regulations" },
    { id: "finance", icon: Landmark, title: "Finance Agent", desc: "Latest reports and verified financial data" },
    { id: "health", icon: HeartPulse, title: "Healthcare", desc: "Evidence-based guidelines and approved information" },
    { id: "dev", icon: Code, title: "Developer Docs", desc: "Current APIs and working code examples" },
];

export function CategorySelection() {
    const [selected, setSelected] = useState<string | null>(null);

    return (
        <div className="w-full max-w-[560px]">
            <div className="text-center mb-9">
                <h1 className="text-[22px] font-bold text-primary tracking-tight mb-1.5">What are you building?</h1>
                <p className="text-[13px] text-muted-foreground">Choose the category that best describes your use case with supermemory.</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
                {categories.map((c) => {
                    const Icon = c.icon;
                    return (
                        <button key={c.id} onClick={() => setSelected(c.id)}
                            className={`flex flex-col items-start p-4.5 border rounded-xl transition-all cursor-pointer text-left ${selected === c.id ? "border-primary bg-secondary shadow-sm" : "border-border hover:border-primary/30 hover:shadow-sm"}`}>
                            <Icon size={18} className={`mb-2.5 ${selected === c.id ? "text-primary" : "text-muted-foreground"}`} />
                            <h3 className="text-[13px] font-semibold text-primary mb-0.5">{c.title}</h3>
                            <p className="text-[11px] text-muted-foreground leading-relaxed">{c.desc}</p>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
