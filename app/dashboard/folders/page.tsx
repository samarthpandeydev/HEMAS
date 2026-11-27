'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { 
  Folder, 
  Plus, 
  MoreVertical, 
  Share2, 
  Trash2, 
  Edit3,
  Search,
  Filter,
  ChevronRight,
  FileText,
  Image as ImageIcon,
  Code,
  Database
} from 'lucide-react'
import Link from 'next/link'

interface Folder {
  id: string
  name: string
  description: string
  memory_count: number
  type: 'general' | 'code' | 'documents' | 'images'
  updated_at: string
  shared: boolean
}

export default function FoldersPage() {
  const [folders, setFolders] = useState<Folder[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newFolderName, setNewFolderName] = useState('')
  const [newFolderType, setNewFolderType] = useState<'general' | 'code' | 'documents' | 'images'>('general')
  
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const fetchFolders = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }

      // Fetch from memories table grouped by category
      const { data: memories } = await supabase
        .from('memories')
        .select('category, count')
        .eq('user_id', user.id)

      // Create folder structure from categories
      const defaultFolders: Folder[] = [
        { id: '1', name: 'All Memories', description: 'Everything in one place', memory_count: 1321, type: 'general', updated_at: '2 min ago', shared: false },
        { id: '2', name: 'Code Snippets', description: 'Saved code and scripts', memory_count: 156, type: 'code', updated_at: '1 hour ago', shared: false },
        { id: '3', name: 'Documents', description: 'PDFs, docs, and notes', memory_count: 423, type: 'documents', updated_at: '3 hours ago', shared: false },
        { id: '4', name: 'Screenshots', description: 'Captured images', memory_count: 89, type: 'images', updated_at: '1 day ago', shared: false },
        { id: '5', name: 'API Integrations', description: 'Connected service data', memory_count: 234, type: 'general', updated_at: '2 days ago', shared: true },
      ]

      setFolders(defaultFolders)
      setLoading(false)
    }

    fetchFolders()
  }, [])

  const handleCreateFolder = async () => {
    if (!newFolderName.trim()) return

    const newFolder: Folder = {
      id: Date.now().toString(),
      name: newFolderName,
      description: 'Custom folder',
      memory_count: 0,
      type: newFolderType,
      updated_at: 'Just now',
      shared: false
    }

    setFolders([...folders, newFolder])
    setNewFolderName('')
    setShowCreateModal(false)
  }

  const getFolderIcon = (type: string) => {
    switch (type) {
      case 'code': return <Code size={24} className="text-[#171717]" />
      case 'documents': return <FileText size={24} className="text-[#171717]" />
      case 'images': return <ImageIcon size={24} className="text-[#171717]" />
      default: return <Folder size={24} className="text-[#171717]" />
    }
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
          <h1 className="text-[28px] font-bold text-[#171717]">My Folders</h1>
          <p className="text-[16px] text-[#737373] mt-1">Organize and manage your AI memory collections</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-[#F5F5F5] rounded-lg border border-[#E5E5E5] min-w-[280px]">
            <Search size={16} className="text-[#A3A3A3]" />
            <input 
              type="text" 
              placeholder="Search folders..." 
              className="bg-transparent flex-1 text-[14px] text-[#171717] placeholder:text-[#A3A3A3] focus:outline-none"
            />
          </div>
          <button className="p-2 text-[#A3A3A3] hover:text-[#171717] transition-colors">
            <Filter size={20} />
          </button>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#171717] text-white rounded-lg font-medium hover:bg-[#333] transition-colors"
          >
            <Plus size={18} />
            <span>New Folder</span>
          </button>
        </div>
      </div>

      {/* Folders Grid */}
      <div className="px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {folders.map((folder) => (
            <div 
              key={folder.id}
              className="group bg-[#F5F5F5] rounded-2xl p-5 hover:bg-[#EAEAEA] transition-all cursor-pointer border border-transparent hover:border-[#E5E5E5]"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  {getFolderIcon(folder.type)}
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1.5 hover:bg-[#D4D4D4] rounded-lg transition-colors">
                    <Share2 size={16} className="text-[#737373]" />
                  </button>
                  <button className="p-1.5 hover:bg-[#D4D4D4] rounded-lg transition-colors">
                    <MoreVertical size={16} className="text-[#737373]" />
                  </button>
                </div>
              </div>
              
              <h3 className="text-[16px] font-semibold text-[#171717] mb-1">{folder.name}</h3>
              <p className="text-[13px] text-[#737373] mb-4">{folder.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Database size={14} className="text-[#A3A3A3]" />
                  <span className="text-[13px] text-[#525252]">{folder.memory_count.toLocaleString()} memories</span>
                </div>
                {folder.shared && (
                  <span className="text-[11px] font-medium text-[#16A34A] bg-[#F0FDF4] px-2 py-0.5 rounded-full">
                    Shared
                  </span>
                )}
              </div>
              
              <div className="mt-4 pt-4 border-t border-[#E5E5E5] flex items-center justify-between">
                <span className="text-[12px] text-[#A3A3A3]">Updated {folder.updated_at}</span>
                <ChevronRight size={16} className="text-[#A3A3A3]" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Folder Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h2 className="text-[20px] font-bold text-[#171717] mb-4">Create New Folder</h2>
            
            <div className="space-y-4">
              <div>
                <label className="text-[13px] font-medium text-[#525252] mb-2 block">Folder Name</label>
                <input
                  type="text"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder="e.g., Project X Memories"
                  className="w-full h-11 bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg px-4 text-[14px] text-[#171717] focus:outline-none focus:border-[#171717]"
                />
              </div>
              
              <div>
                <label className="text-[13px] font-medium text-[#525252] mb-2 block">Folder Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: 'general', label: 'General', icon: Folder },
                    { value: 'code', label: 'Code', icon: Code },
                    { value: 'documents', label: 'Documents', icon: FileText },
                    { value: 'images', label: 'Images', icon: ImageIcon },
                  ].map((type) => (
                    <button
                      key={type.value}
                      onClick={() => setNewFolderType(type.value as any)}
                      className={`flex items-center gap-2 p-3 rounded-lg border transition-colors ${
                        newFolderType === type.value 
                          ? 'border-[#171717] bg-[#F5F5F5]' 
                          : 'border-[#E5E5E5] hover:border-[#D4D4D4]'
                      }`}
                    >
                      <type.icon size={16} className="text-[#737373]" />
                      <span className="text-[13px] text-[#525252]">{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-end gap-3 mt-6">
              <button 
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 text-[14px] font-medium text-[#525252] hover:text-[#171717] transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleCreateFolder}
                className="px-6 py-2 bg-[#171717] text-white rounded-lg font-medium hover:bg-[#333] transition-colors"
              >
                Create Folder
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
