"use client";

import { useState, useEffect } from 'react';
import { 
  Search, 
  Plus, 
  Folder, 
  Home,
  Users,
  Star,
  ChevronLeft,
  CheckSquare,
  Upload,
  Lock,
  HelpCircle,
  Code,
  LogOut,
  Settings,
  User,
  ChevronUp,
  Activity,
  FileCode,
  Plug,
  Webhook,
  BookOpen
} from "lucide-react";
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const mainNav = [
  { name: "Home", icon: Home, active: true, href: "/dashboard" },
  { name: "My Folders", icon: Folder, href: "/dashboard/folders" },
  { name: "Shared Folders", icon: Users, href: "/dashboard/shared" },
];

const devTools = [
  { name: "API Health", icon: Activity, href: "/dashboard/api-health" },
  { name: "API Docs", icon: FileCode, href: "/dashboard/api-docs" },
  { name: "Integrations", icon: Plug, href: "/dashboard/integrations" },
  { name: "Webhooks", icon: Webhook, href: "/dashboard/webhooks" },
];

const categories = [
  { name: "Completed projects", icon: CheckSquare },
  { name: "To upload", icon: Upload },
  { name: "Private files", icon: Lock },
  { name: "In question", icon: HelpCircle },
  { name: "Code Files", icon: Code },
];

const favorites = [
  { name: "Important Notes" },
  { name: "Project Ideas" },
];

export function Sidebar() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user: authUser } } = await supabase.auth.getUser();
      if (authUser) {
        setUser(authUser);
        const { data: profileData } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authUser.id)
          .single();
        if (profileData) setProfile(profileData);
      }
    };
    getUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  const getInitials = (name: string) => {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'S';
  };

  return (
    <aside className={`${collapsed ? 'w-[72px]' : 'w-[260px]'} h-screen bg-white flex flex-col text-[14px] overflow-hidden transition-all duration-200`} style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>
      
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {/* Name Block - Logo Header */}
        <div className="bg-[#F5F5F5] rounded-xl p-3">
          <div className="flex items-center justify-between">
            {!collapsed && (
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 bg-[#171717] rounded-md flex items-center justify-center">
                  <span className="text-white text-[12px] font-semibold">S</span>
                </div>
                <span className="font-semibold text-[#171717] text-[15px]">StateLayer</span>
              </div>
            )}
            <button 
              onClick={() => setCollapsed(!collapsed)}
              className="p-1 hover:bg-[#E0E0E0] rounded transition-colors ml-auto"
            >
              <ChevronLeft size={16} className={`text-[#737373] transition-transform ${collapsed ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        {/* Options Block - Main Navigation */}
        {!collapsed && (
          <div className="bg-[#F5F5F5] rounded-xl p-2 space-y-0.5">
            {mainNav.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                  item.active 
                    ? "bg-[#E8E8E8] text-[#171717] font-medium" 
                    : "text-[#525252] hover:bg-[#E8E8E8]"
                }`}
              >
                <item.icon size={18} className={item.active ? "text-[#171717]" : "text-[#737373]"} strokeWidth={1.5} />
                <span>{item.name}</span>
              </Link>
            ))}

            {/* Search */}
            <div className="px-1 py-1">
              <div className="relative flex items-center">
                <Search className="absolute left-2.5 text-[#737373]" size={16} strokeWidth={1.5} />
                <input 
                  type="text" 
                  placeholder="Search memories..." 
                  className="w-full h-9 bg-transparent pl-9 pr-10 text-[14px] text-[#171717] placeholder:text-[#737373] focus:outline-none"
                />
                <span className="absolute right-2 text-[11px] text-[#A3A3A3] bg-[#E5E5E5] px-1 py-0.5 rounded">⌘K</span>
              </div>
            </div>
          </div>
        )}

        {/* Favourites Block */}
        {!collapsed && (
          <div className="bg-[#F5F5F5] rounded-xl p-2 space-y-0.5">
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-[#525252] hover:bg-[#E8E8E8] transition-colors">
              <Star size={18} className="text-[#737373]" strokeWidth={1.5} />
              <span>Favourites</span>
            </button>
            {favorites.map((item) => (
              <button
                key={item.name}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-[#525252] hover:bg-[#E8E8E8] transition-colors"
              >
                <Folder size={18} className="text-[#A3A3A3]" strokeWidth={1.5} />
                <span className="truncate">{item.name}</span>
              </button>
            ))}
          </div>
        )}

        {/* Developer Tools Block */}
        {!collapsed && (
          <div className="bg-[#F5F5F5] rounded-xl p-2 space-y-0.5">
            <div className="px-3 py-2">
              <span className="text-[11px] font-semibold text-[#A3A3A3] uppercase tracking-wider">Developer</span>
            </div>
            {devTools.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-[#525252] hover:bg-[#E8E8E8] transition-colors"
              >
                <item.icon size={18} className="text-[#737373]" strokeWidth={1.5} />
                <span>{item.name}</span>
              </Link>
            ))}
          </div>
        )}

        {/* Categories Block */}
        {!collapsed && (
          <div className="bg-[#F5F5F5] rounded-xl p-2 space-y-0.5">
            {categories.map((item) => (
              <button
                key={item.name}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-[#525252] hover:bg-[#E8E8E8] transition-colors"
              >
                <item.icon size={18} className="text-[#A3A3A3]" strokeWidth={1.5} />
                <span className="truncate">{item.name}</span>
              </button>
            ))}
            <button className="w-full flex items-center gap-2.5 px-3 py-2.5 text-[#737373] hover:text-[#525252] transition-colors mt-1">
              <Plus size={16} strokeWidth={1.5} />
              <span>New Category</span>
            </button>
          </div>
        )}
      </div>

      {/* Bottom - User Profile with Dropdown */}
      <div className="p-3 relative">
        <div className="bg-[#F5F5F5] rounded-xl p-2.5">
          <button 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="w-full flex items-center justify-between hover:bg-[#E8E8E8] rounded-lg transition-colors px-2 py-1.5"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 bg-[#171717] rounded-full flex items-center justify-center text-white text-[11px] font-medium overflow-hidden shrink-0">
                 {profile?.avatar_url ? (
                   <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
                 ) : (
                   <span>{getInitials(profile?.full_name || user?.email)}</span>
                 )}
              </div>
              {!collapsed && (
                <span className="text-[14px] text-[#171717] truncate">{profile?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'User'}</span>
              )}
            </div>
            {!collapsed && (
              <ChevronUp size={14} className={`text-[#737373] transition-transform ${showProfileMenu ? '' : 'rotate-180'}`} />
            )}
          </button>

          {/* Profile Dropdown Menu */}
          {showProfileMenu && !collapsed && (
            <div className="mt-2 pt-2 border-t border-[#E5E5E5] space-y-1">
              <Link 
                href="/dashboard/settings" 
                className="w-full flex items-center gap-3 px-2 py-2 rounded-lg text-left text-[#525252] hover:bg-[#E8E8E8] transition-colors"
              >
                <Settings size={16} className="text-[#737373]" strokeWidth={1.5} />
                <span>Settings</span>
              </Link>
              <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-2 py-2 rounded-lg text-left text-[#525252] hover:bg-[#E8E8E8] transition-colors"
              >
                <LogOut size={16} className="text-[#737373]" strokeWidth={1.5} />
                <span>Sign out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
