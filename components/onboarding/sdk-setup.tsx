"use client";

import { useState } from "react";

export function SdkSetup() {
    const [copied, setCopied] = useState(false);

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="text-center">
            <h1 className="text-[18px] font-medium text-gray-900 mb-2">Set up your SDK</h1>
            <p className="text-[14px] text-gray-500 mb-8">Follow these steps to connect StateLayer.</p>

            <div className="space-y-4 text-left">
                {/* Step 1 */}
                <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="w-5 h-5 rounded-full bg-gray-900 text-white text-[10px] font-medium flex items-center justify-center">1</span>
                        <span className="text-[13px] font-medium text-gray-900">Install the package</span>
                    </div>
                    <div className="bg-gray-100 rounded px-3 py-2 flex items-center justify-between font-mono text-[12px] text-gray-700">
                        <code>pip install statelayer</code>
                        <button onClick={() => handleCopy("pip install statelayer")} className="text-gray-400 hover:text-gray-600 transition-colors">
                            {copied ? "✓" : "Copy"}
                        </button>
                    </div>
                </div>

                {/* Step 2 */}
                <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="w-5 h-5 rounded-full bg-gray-200 text-gray-600 text-[10px] font-medium flex items-center justify-center">2</span>
                        <span className="text-[13px] font-medium text-gray-900">Add your API key</span>
                    </div>
                    <div className="bg-gray-100 rounded px-3 py-2 font-mono text-[12px] text-gray-700">
                        <code>export STATELAYER_API_KEY=&quot;your-api-key&quot;</code>
                    </div>
                </div>

                {/* Step 3 */}
                <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="w-5 h-5 rounded-full bg-gray-200 text-gray-600 text-[10px] font-medium flex items-center justify-center">3</span>
                        <span className="text-[13px] font-medium text-gray-900">Verify installation</span>
                    </div>
                    <div className="bg-gray-100 rounded px-3 py-2 font-mono text-[12px] text-gray-700">
                        <pre className="whitespace-pre-wrap">{`from statelayer import StateLayer

client = StateLayer()
client.add("Your first memory")`}</pre>
                    </div>
                </div>
            </div>
        </div>
    );
}
