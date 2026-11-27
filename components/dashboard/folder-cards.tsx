"use client";

import { Folder, FileText, Image, FileCode, FileSpreadsheet } from "lucide-react";

const folders = [
    { id: "1", name: "Onboarding", files: 15, icons: ["drive", "notion"] },
    { id: "2", name: "Integrations", files: 5, icons: ["notion", "drive", "slack"] },
    { id: "3", name: "Documents", files: 10, icons: ["word", "pdf"] },
    { id: "4", name: "Design Assets", files: 8, icons: ["figma", "image"] },
    { id: "5", name: "Code Snippets", files: 23, icons: ["code"] },
    { id: "6", name: "Team Data", files: 12, icons: ["sheet", "drive"] },
];

const getIconComponent = (iconName: string) => {
    switch (iconName) {
        case "drive":
            return <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-white text-[10px] font-bold">G</div>;
        case "notion":
            return <div className="w-5 h-5 rounded bg-gray-800 flex items-center justify-center text-white text-[10px] font-bold">N</div>;
        case "slack":
            return <div className="w-5 h-5 rounded bg-purple-500 flex items-center justify-center text-white text-[10px] font-bold">S</div>;
        case "word":
            return <div className="w-5 h-5 rounded bg-blue-600 flex items-center justify-center text-white text-[10px]">W</div>;
        case "pdf":
            return <div className="w-5 h-5 rounded bg-red-500 flex items-center justify-center text-white text-[10px]">P</div>;
        case "figma":
            return <div className="w-5 h-5 rounded bg-purple-600 flex items-center justify-center text-white text-[10px]">F</div>;
        case "image":
            return <Image size={18} className="text-gray-600" alt="Image" />;
        case "code":
            return <FileCode size={18} className="text-gray-600" />;
        case "sheet":
            return <FileSpreadsheet size={18} className="text-green-600" />;
        default:
            return <FileText size={18} className="text-gray-600" />;
    }
};

export function FolderCards() {
    return (
        <div>
            <h2 className="text-[18px] font-semibold text-gray-900 mb-4">Folders</h2>
            <div className="grid grid-cols-3 gap-4">
                {folders.map((folder) => (
                    <button
                        key={folder.id}
                        className="group relative p-4 bg-gray-50 hover:bg-gray-100 rounded-xl border border-gray-100 hover:border-gray-200 transition-all text-left"
                    >
                        {/* Folder Icon */}
                        <div className="mb-3">
                            <Folder size={48} className="text-gray-600 fill-gray-200" strokeWidth={1.5} />
                        </div>
                        
                        {/* File Type Icons */}
                        <div className="flex items-center gap-1 mb-2">
                            {folder.icons.slice(0, 3).map((icon, idx) => (
                                <div key={idx} className="-ml-1 first:ml-0">
                                    {getIconComponent(icon)}
                                </div>
                            ))}
                        </div>
                        
                        {/* Folder Info */}
                        <p className="text-[14px] font-medium text-gray-900">{folder.name}</p>
                        <p className="text-[12px] text-gray-500">{folder.files} Files</p>
                    </button>
                ))}
            </div>
        </div>
    );
}
