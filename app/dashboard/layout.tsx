import { Sidebar } from "@/components/dashboard/sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen bg-white font-sans text-[#171717] overflow-hidden" style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <main className="flex-1 overflow-y-auto custom-scrollbar font-sans">
                    {children}
                </main>
            </div>
        </div>
    );
}
