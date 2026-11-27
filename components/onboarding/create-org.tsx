"use client";

import { useState } from "react";

const companySizes = ["Just me", "2-10", "11-50", "51-200", "201-1,000", "1,000+"];

export function CreateOrg() {
    const [orgName, setOrgName] = useState("");
    const [selectedSize, setSelectedSize] = useState("");

    const slug = orgName.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");

    return (
        <div className="text-center">
            <h1 className="text-[18px] font-medium text-gray-900 mb-2">Create Your Organization</h1>
            <p className="text-[14px] text-gray-500 mb-8">Set up your team&apos;s workspace in StateLayer.</p>

            <div className="space-y-4 text-left">
                <div>
                    <label className="block text-[13px] text-gray-600 mb-1.5">Organization name</label>
                    <input
                        type="text"
                        placeholder="Acme Inc."
                        value={orgName}
                        onChange={(e) => setOrgName(e.target.value)}
                        className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded text-[14px] placeholder:text-gray-400 focus:outline-none focus:border-gray-400 transition-colors"
                    />
                </div>

                <div>
                    <label className="block text-[13px] text-gray-600 mb-1.5">Slug</label>
                    <input
                        type="text"
                        value={slug}
                        readOnly
                        className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded text-[14px] text-gray-400"
                    />
                </div>

                <div>
                    <label className="block text-[13px] text-gray-600 mb-2">Company size</label>
                    <div className="grid grid-cols-3 gap-2">
                        {companySizes.map((size) => (
                            <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                className={`px-3 py-2 text-[13px] border rounded transition-all ${
                                    selectedSize === size
                                        ? "border-gray-900 bg-gray-50 text-gray-900"
                                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                                }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
