"use client";

import { ChevronRight, Sidebar as SidebarIcon } from "lucide-react";

export function TopBar() {
  return (
    <div className="flex items-center gap-4 px-6 h-14 border-b border-[#E5E7EB] bg-white font-sans">
      <button className="p-1 hover:bg-gray-100 rounded-md transition-colors text-[#6B7280]">
        <SidebarIcon size={18} strokeWidth={1.5} />
      </button>
      <div className="flex items-center gap-2 text-[13px] text-[#6B7280]">
        <span className="hover:text-[#111827] cursor-pointer transition-colors">Building Your Application</span>
        <ChevronRight size={14} className="text-[#9CA3AF]" strokeWidth={1.5} />
        <span className="text-[#111827] font-medium">Data Fetching</span>
      </div>
    </div>
  );
}


