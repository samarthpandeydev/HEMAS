const cards = [
    { 
        title: "Documentation", 
        desc: "Read the API reference and technical guides to build your agents."
    },
    { 
        title: "Quick Start", 
        desc: "Get up and running with our step-by-step onboarding flow."
    },
    { 
        title: "Examples", 
        desc: "See what others are building and fork community templates."
    },
];

export function ExploreCards() {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-[#171717]">Explore Ecosystem</h2>
                <button className="text-[13px] text-[#737373] hover:text-[#171717] transition-colors">
                    View all
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {cards.map((c) => (
                    <div
                        key={c.title}
                        className="group p-5 border border-[#e5e5e5] rounded-lg hover:border-[#171717] transition-colors cursor-pointer"
                    >
                        <h3 className="text-[15px] font-medium text-[#171717] mb-1">{c.title}</h3>
                        <p className="text-[13px] text-[#737373] leading-relaxed">{c.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
