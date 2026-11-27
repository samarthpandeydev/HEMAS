import { Separator } from "@/components/ui/separator";

export function CompanyLogos() {
    return (
        <div className="absolute bottom-0 left-0 right-0 bg-white">
            <Separator />
            <div className="max-w-4xl mx-auto px-8 py-6 text-center">
                <p className="text-[9px] font-semibold tracking-[0.25em] text-muted-foreground uppercase mb-5">
                    Used by companies you (and we) love
                </p>
                <div className="flex items-center justify-center gap-8 flex-wrap">
                    <span className="text-sm font-bold text-primary/50 tracking-wide flex items-center gap-1">
                        <span className="text-base">▲</span> Aside
                    </span>
                    <span className="text-sm font-extrabold text-primary/50 tracking-[0.15em]">
                        ADAPTA
                    </span>
                    <span className="text-sm font-bold text-primary/50 tracking-wide flex items-center gap-1">
                        <span className="text-base">◉</span> Cluely
                    </span>
                    <span className="text-sm font-bold text-primary/50 tracking-wide flex items-center gap-1">
                        <span className="text-base">⚙</span> Composio
                    </span>
                    <span className="text-sm font-bold text-primary/50 italic">
                        Pocket
                    </span>
                    <span className="px-3.5 py-1.5 border border-dashed border-border rounded-md text-[11px] text-muted-foreground font-medium">
                        Your logo here
                    </span>
                </div>
            </div>
        </div>
    );
}
