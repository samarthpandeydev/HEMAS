"use client";

import { useState } from "react";

const templates = [
    { id: "gpa", title: "General Assistant", desc: "Personal assistant with memory of conversations and notes" },
    { id: "support", title: "Support Agent", desc: "Customer support with knowledge base integration" },
    { id: "legal", title: "Legal Assistant", desc: "Legal knowledge with contracts and regulations" },
    { id: "finance", title: "Finance Agent", desc: "Financial reports and data analysis" },
    { id: "health", title: "Healthcare", desc: "Clinical guidelines and medical information" },
    { id: "dev", title: "Developer Docs", desc: "API documentation and code examples" },
];

export function OrgContext() {
    const [context, setContext] = useState("");
    const [selectedTemplate, setSelectedTemplate] = useState("");

    return (
        <div className="text-center">
            <h1 className="text-[18px] font-medium text-gray-900 mb-2">Set Up Organization Context</h1>
            <p className="text-[14px] text-gray-500 mb-8">Define how content should be processed for your use case.</p>

            <div className="space-y-4 text-left">
                <div>
                    <label className="block text-[13px] text-gray-600 mb-1.5">Organizational Context</label>
                    <textarea
                        value={context}
                        onChange={(e) => setContext(e.target.value)}
                        placeholder="Describe how content should be processed..."
                        rows={3}
                        className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded text-[14px] placeholder:text-gray-400 focus:outline-none focus:border-gray-400 transition-colors resize-none"
                    />
                </div>

                <div>
                    <label className="block text-[13px] text-gray-600 mb-2">Choose a template</label>
                    <div className="grid grid-cols-2 gap-2">
                        {templates.map((t) => (
                            <button
                                key={t.id}
                                onClick={() => setSelectedTemplate(t.id)}
                                className={`flex flex-col items-start p-3 border rounded-lg transition-all text-left ${
                                    selectedTemplate === t.id
                                        ? "border-gray-900 bg-gray-50"
                                        : "border-gray-200 hover:border-gray-300"
                                }`}
                            >
                                <h3 className="text-[13px] font-medium text-gray-900 mb-0.5">{t.title}</h3>
                                <p className="text-[11px] text-gray-500 leading-relaxed">{t.desc}</p>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
