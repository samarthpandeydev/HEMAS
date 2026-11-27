"use client";

import { useState } from "react";

const purposes = [
    { id: "plugins", title: "Plugins", description: "Use with Claude Code, Cursor, OpenCode, or ClawdBot" },
    { id: "api", title: "API Integration", description: "Build with our API, SDK, and memory endpoints" },
];

export function PurposeSelection() {
    const [selected, setSelected] = useState<string | null>(null);

    return (
        <div className="text-center">
            <h1 className="text-[18px] font-medium text-gray-900 mb-2">What brings you here?</h1>
            <p className="text-[14px] text-gray-500 mb-8">This helps us tailor your experience.</p>

            <div className="flex gap-3">
                {purposes.map((p) => (
                    <button
                        key={p.id}
                        onClick={() => setSelected(p.id)}
                        className={`flex-1 flex flex-col items-start p-4 border rounded-lg transition-all text-left ${
                            selected === p.id
                                ? "border-gray-900 bg-gray-50"
                                : "border-gray-200 hover:border-gray-300"
                        }`}
                    >
                        <h3 className="text-[14px] font-medium text-gray-900 mb-1">{p.title}</h3>
                        <p className="text-[12px] text-gray-500 leading-relaxed">{p.description}</p>
                    </button>
                ))}
            </div>
        </div>
    );
}
