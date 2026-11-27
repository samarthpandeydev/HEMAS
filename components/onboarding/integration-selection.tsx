"use client";

import { useState } from "react";

const integrations = [
    { id: "js", title: "JavaScript SDK", sub: "npm install @statelayer/sdk" },
    { id: "py", title: "Python SDK", sub: "pip install statelayer" },
    { id: "openai", title: "OpenAI", sub: "Memory-enabled OpenAI client" },
    { id: "anthropic", title: "Anthropic", sub: "Claude with persistent memory" },
    { id: "langchain", title: "LangChain", sub: "Memory for LangChain agents" },
    { id: "vercel", title: "Vercel AI SDK", sub: "Stream with memory" },
];

export function IntegrationSelection() {
    const [selected, setSelected] = useState<string | null>(null);

    return (
        <div className="text-center">
            <h1 className="text-[18px] font-medium text-gray-900 mb-2">Choose an Integration</h1>
            <p className="text-[14px] text-gray-500 mb-8">Select how you want to connect to StateLayer.</p>

            <div className="grid grid-cols-2 gap-2">
                {integrations.map((i) => (
                    <button
                        key={i.id}
                        onClick={() => setSelected(i.id)}
                        className={`flex flex-col items-start p-3 border rounded-lg transition-all text-left ${
                            selected === i.id
                                ? "border-gray-900 bg-gray-50"
                                : "border-gray-200 hover:border-gray-300"
                        }`}
                    >
                        <h3 className="text-[13px] font-medium text-gray-900 mb-0.5">{i.title}</h3>
                        <p className="text-[11px] text-gray-500">{i.sub}</p>
                    </button>
                ))}
            </div>
        </div>
    );
}
