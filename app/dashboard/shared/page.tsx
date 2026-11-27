'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { 
  Folder, 
  Users, 
  MoreVertical, 
  Link as LinkIcon,
  Copy,
  CheckCircle2,
  UserPlus,
  Shield,
  Clock
} from 'lucide-react'
import Link from 'next/link'

interface SharedFolder {
  id: string
  name: string
  owner: string
  members: number
  memory_count: number
  access: 'view' | 'edit' | 'admin'
  updated_at: string
}

export default function SharedFoldersPage() {
  const [sharedFolders, setSharedFolders] = useState<SharedFolder[]>([])
  const [loading, setLoading] = useState(true)
  const [copiedLink, setCopiedLink] = useState<string | null>(null)
  
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const fetchSharedFolders = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }

      // Mock shared folders for now - in real app would fetch from workspace_members table
      const mockShared: SharedFolder[] = [
        { 
          id: '1', 
          name: 'Team Project Alpha', 
          owner: 'john@company.com', 
          members: 5, 
          memory_count: 342, 
          access: 'edit',
          updated_at: '2 hours ago'
        },
        { 
          id: '2', 
          name: 'Research Database', 
          owner: 'sarah@company.com', 
          members: 12, 
          memory_count: 1289, 
          access: 'view',
          updated_at: '1 day ago'
        },
        { 
          id: '3', 
          name: 'Client Workflows', 
          owner: 'mike@company.com', 
          members: 3, 
          memory_count: 89, 
          access: 'admin',
          updated_at: '3 days ago'
        },
      ]

      setSharedFolders(mockShared)
      setLoading(false)
    }

    fetchSharedFolders()
  }, [])

  const copyLink = (id: string) => {
    navigator.clipboard.writeText(`https://statelayer.io/shared/${id}`)
    setCopiedLink(id)
    setTimeout(() => setCopiedLink(null), 2000)
  }

  const getAccessBadge = (access: string) => {
    const colors = {
      view: 'bg-[#F5F5F5] text-[#737373]',
      edit: 'bg-[#E0F2FE] text-[#0284C7]',
      admin: 'bg-[#F0FDF4] text-[#16A34A]'
    }
    return (
      <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${colors[access as keyof typeof colors]}`}>
        {access.charAt(0).toUpperCase() + access.slice(1)}
      </span>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#171717]"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-8 py-6">
        <div>
          <h1 className="text-[28px] font-bold text-[#171717]">Shared Folders</h1>
          <p className="text-[16px] text-[#737373] mt-1">Collaborate on memory collections with your team</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#171717] text-white rounded-lg font-medium hover:bg-[#333] transition-colors">
          <UserPlus size={18} />
          <span>Join Folder</span>
        </button>
      </div>

      {/* Shared Folders List */}
      <div className="px-8 pb-12 max-w-4xl">
        {sharedFolders.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-[#F5F5F5] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users size={32} className="text-[#A3A3A3]" />
            </div>
            <h3 className="text-[18px] font-semibold text-[#171717] mb-2">No shared folders yet</h3>
            <p className="text-[14px] text-[#737373] max-w-md mx-auto">
              Folders shared with you will appear here. Ask your team members to invite you to collaborate.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {sharedFolders.map((folder) => (
              <div 
                key={folder.id}
                className="group flex items-center justify-between p-4 bg-[#F5F5F5] rounded-2xl hover:bg-[#EAEAEA] transition-all cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Folder size={24} className="text-[#171717]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-[16px] font-semibold text-[#171717]">{folder.name}</h3>
                      {getAccessBadge(folder.access)}
                    </div>
                    <div className="flex items-center gap-4 text-[13px] text-[#737373]">
                      <span>Owner: {folder.owner}</span>
                      <span className="w-1 h-1 bg-[#D4D4D4] rounded-full" />
                      <span className="flex items-center gap-1">
                        <Users size={14} />
                        {folder.members} members
                      </span>
                      <span className="w-1 h-1 bg-[#D4D4D4] rounded-full" />
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {folder.updated_at}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation()
                      copyLink(folder.id)
                    }}
                    className="p-2 hover:bg-[#D4D4D4] rounded-lg transition-colors"
                    title="Copy share link"
                  >
                    {copiedLink === folder.id ? (
                      <CheckCircle2 size={18} className="text-[#16A34A]" />
                    ) : (
                      <LinkIcon size={18} className="text-[#737373]" />
                    )}
                  </button>
                  <button className="p-2 hover:bg-[#D4D4D4] rounded-lg transition-colors">
                    <MoreVertical size={18} className="text-[#737373]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Info Box */}
        <div className="mt-8 p-4 bg-[#F0FDF4] rounded-xl border border-[#BBF7D0]">
          <div className="flex items-start gap-3">
            <Shield size={20} className="text-[#16A34A] mt-0.5" />
            <div>
              <h4 className="text-[14px] font-semibold text-[#166534] mb-1">Shared Access Control</h4>
              <p className="text-[13px] text-[#15803D]">
                View: Can read memories • Edit: Can add & modify • Admin: Full control including member management
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
