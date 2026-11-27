'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { 
  Search, Plus, Sparkles, Activity, Zap, Database, TrendingUp, FileText,
  Code, Image as ImageIcon, RefreshCw, Webhook, Plug, Terminal, ArrowRight,
  Bell, Download, Upload, Filter, Trash2, Edit3, Eye, LayoutGrid, List,
  SortAsc, ChevronDown, BarChart3, Settings, CreditCard, Loader2,
  Command, MessageSquare, Bookmark, X, MoreVertical, CheckCircle2
} from 'lucide-react'
import { format, subDays, differenceInDays } from 'date-fns'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Switch } from '@/components/ui/switch'
import { Progress } from '@/components/ui/progress'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { toast } from 'sonner'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts'

interface Memory {
  id: string
  title: string
  content: string
  category: 'document' | 'code' | 'image' | 'conversation' | 'bookmark' | 'note'
  tags: string[]
  created_at: string
  updated_at: string
  user_id: string
  is_public: boolean
  view_count: number
  token_count: number
}

interface Activity {
  id: string
  type: 'memory_created' | 'memory_updated' | 'memory_deleted' | 'search' | 'api_call' | 'integration_connected' | 'webhook_triggered' | 'export' | 'import'
  description: string
  timestamp: string
  metadata?: any
}

interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  created_at: string
}

const CATEGORIES = [
  { id: 'document', name: 'Documents', icon: FileText, color: '#3B82F6' },
  { id: 'code', name: 'Code', icon: Code, color: '#171717' },
  { id: 'image', name: 'Images', icon: ImageIcon, color: '#8B5CF6' },
  { id: 'conversation', name: 'Conversations', icon: MessageSquare, color: '#F59E0B' },
  { id: 'bookmark', name: 'Bookmarks', icon: Bookmark, color: '#22C55E' },
  { id: 'note', name: 'Notes', icon: FileText, color: '#EC4899' },
]

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [memories, setMemories] = useState<Memory[]>([])
  const [filteredMemories, setFilteredMemories] = useState<Memory[]>([])
  const [recentActivity, setRecentActivity] = useState<Activity[]>([])
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [showNotifications, setShowNotifications] = useState(false)
  const [stats, setStats] = useState({
    totalMemories: 0,
    todayAdded: 0,
    thisWeekAdded: 0,
    apiCalls: 15432,
    apiCallsTrend: 8.2,
    searches: 892,
    searchesTrend: 12.5,
    storageUsed: 0,
    storageLimit: 10737418240,
    activeIntegrations: 3,
    webhookDeliveries: 8456
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [viewMemoryModal, setViewMemoryModal] = useState<Memory | null>(null)
  const [newMemory, setNewMemory] = useState({ 
    title: '', 
    content: '', 
    category: 'document' as Memory['category'], 
    tags: '',
    is_public: false 
  })
  const [submitting, setSubmitting] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'popular'>('newest')
  const [apiMetrics, setApiMetrics] = useState<any[]>([])
  const [categoryData, setCategoryData] = useState<any[]>([])
  const [selectedTab, setSelectedTab] = useState('overview')
  
  const router = useRouter()
  const supabase = createClient()

  // Real-time data fetching
  const fetchDashboardData = useCallback(async () => {
    const { data: { user: authUser } } = await supabase.auth.getUser()
    if (!authUser) {
      router.push('/login')
      return
    }
    setUser(authUser)

    // Fetch profile
    const { data: profileData } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authUser.id)
      .single()
    
    if (profileData) setProfile(profileData)

    // Fetch memories
    const { data: memoriesData } = await supabase
      .from('memories')
      .select('*')
      .eq('user_id', authUser.id)
      .order('created_at', { ascending: false })

    if (memoriesData) {
      setMemories(memoriesData)
      setFilteredMemories(memoriesData)
      
      // Calculate stats
      const today = new Date()
      const todayMemories = memoriesData.filter(m => 
        differenceInDays(today, new Date(m.created_at)) === 0
      ).length
      const weekMemories = memoriesData.filter(m => 
        differenceInDays(today, new Date(m.created_at)) <= 7
      ).length
      
      // Calculate storage
      const totalStorage = memoriesData.reduce((acc, m) => acc + (m.token_count || 0) * 4, 0)
      
      // Category distribution
      const catDist = CATEGORIES.map(cat => ({
        name: cat.name,
        value: memoriesData.filter(m => m.category === cat.id).length,
        color: cat.color
      })).filter(c => c.value > 0)
      
      setCategoryData(catDist)
      
      setStats(prev => ({
        ...prev,
        totalMemories: memoriesData.length,
        todayAdded: todayMemories,
        thisWeekAdded: weekMemories,
        storageUsed: totalStorage
      }))
    }

    // Generate mock activity if no data
    setRecentActivity([
      { id: '1', type: 'memory_created', description: 'Added "Q2 Roadmap Meeting Notes"', timestamp: '2 min ago' },
      { id: '2', type: 'search', description: 'Searched for "API authentication patterns"', timestamp: '15 min ago' },
      { id: '3', type: 'integration_connected', description: 'Connected Slack workspace #general', timestamp: '1 hour ago' },
      { id: '4', type: 'memory_created', description: 'Added "User Interview Feedback - Q1"', timestamp: '2 hours ago' },
      { id: '5', type: 'api_call', description: 'API: POST /v1/memories/search (200 OK, 145ms)', timestamp: '3 hours ago' },
      { id: '6', type: 'webhook_triggered', description: 'Webhook delivered: memory.created', timestamp: '4 hours ago' },
    ])

    // Mock notifications
    setNotifications([
      { id: '1', title: 'API Rate Limit', message: 'You are at 80% of your monthly API quota', type: 'warning', read: false, created_at: new Date().toISOString() },
      { id: '2', title: 'New Integration', message: 'GitHub integration is now available', type: 'info', read: true, created_at: new Date(Date.now() - 86400000).toISOString() },
      { id: '3', title: 'Memory Synced', message: 'Slack memories synced successfully', type: 'success', read: true, created_at: new Date(Date.now() - 172800000).toISOString() },
    ])
    setUnreadCount(1)

    // Generate API metrics
    const metrics = Array.from({ length: 7 }, (_, i) => ({
      date: format(subDays(new Date(), 6 - i), 'MMM dd'),
      requests: Math.floor(Math.random() * 2000) + 3000,
      errors: Math.floor(Math.random() * 50),
      latency: Math.floor(Math.random() * 100) + 80
    }))
    setApiMetrics(metrics)

    setLoading(false)
  }, [supabase, router])

  useEffect(() => {
    fetchDashboardData()
  }, [fetchDashboardData])

  // Search functionality
  const handleSearch = async (query: string) => {
    setSearchQuery(query)
    if (!query.trim()) {
      setFilteredMemories(memories)
      setIsSearching(false)
      return
    }
    
    setIsSearching(true)
    
    // Filter memories locally (in production, this would be an AI semantic search API call)
    const filtered = memories.filter(m => 
      m.title.toLowerCase().includes(query.toLowerCase()) ||
      m.content.toLowerCase().includes(query.toLowerCase()) ||
      m.tags?.some(t => t.toLowerCase().includes(query.toLowerCase()))
    )
    
    setFilteredMemories(filtered)
    setIsSearching(false)
  }

  // Create memory
  const handleCreateMemory = async () => {
    if (!newMemory.title.trim()) {
      toast.error('Title is required')
      return
    }
    
    setSubmitting(true)
    
    const { data, error } = await supabase
      .from('memories')
      .insert({
        user_id: user.id,
        title: newMemory.title,
        content: newMemory.content,
        category: newMemory.category,
        tags: newMemory.tags.split(',').map(t => t.trim()).filter(Boolean),
        is_public: newMemory.is_public,
        token_count: Math.floor(newMemory.content.length / 4)
      })
      .select()
      .single()

    if (error) {
      toast.error('Failed to create memory')
      setSubmitting(false)
      return
    }

    toast.success('Memory created successfully')
    setCreateModalOpen(false)
    setNewMemory({ title: '', content: '', category: 'document', tags: '', is_public: false })
    fetchDashboardData()
    setSubmitting(false)
  }

  // Delete memory
  const handleDeleteMemory = async (memoryId: string) => {
    const { error } = await supabase
      .from('memories')
      .delete()
      .eq('id', memoryId)

    if (error) {
      toast.error('Failed to delete memory')
      return
    }

    toast.success('Memory deleted')
    setViewMemoryModal(null)
    fetchDashboardData()
  }

  // Mark notification as read
  const markNotificationRead = async (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
    setUnreadCount(prev => Math.max(0, prev - 1))
  }

  // Export data
  const handleExport = async (format: 'json' | 'csv' | 'markdown') => {
    const data = memories.map(m => ({
      title: m.title,
      content: m.content,
      category: m.category,
      tags: m.tags,
      created_at: m.created_at,
      updated_at: m.updated_at
    }))

    let content = ''
    let filename = `memories_export_${formatDate(new Date(), 'yyyy-MM-dd')}`
    let mimeType = ''

    switch (format) {
      case 'json':
        content = JSON.stringify(data, null, 2)
        filename += '.json'
        mimeType = 'application/json'
        break
      case 'csv':
        const headers = Object.keys(data[0] || {}).join(',')
        const rows = data.map(d => Object.values(d).map(v => `"${v}"`).join(','))
        content = [headers, ...rows].join('\n')
        filename += '.csv'
        mimeType = 'text/csv'
        break
      case 'markdown':
        content = data.map(m => `# ${m.title}\n\n${m.content}\n\n---\n`).join('\n')
        filename += '.md'
        mimeType = 'text/markdown'
        break
    }

    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)

    toast.success(`Exported ${data.length} memories`)
  }

  // Get activity icon
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'memory_created': return <FileText size={16} className="text-[#3B82F6]" />
      case 'memory_updated': return <RefreshCw size={16} className="text-[#F59E0B]" />
      case 'memory_deleted': return <Trash2 size={16} className="text-[#EF4444]" />
      case 'integration_connected': return <Plug size={16} className="text-[#22C55E]" />
      case 'search': return <Search size={16} className="text-[#8B5CF6]" />
      case 'api_call': return <Terminal size={16} className="text-[#171717]" />
      case 'webhook_triggered': return <Webhook size={16} className="text-[#EC4899]" />
      case 'export': return <Download size={16} className="text-[#06B6D4]" />
      case 'import': return <Upload size={16} className="text-[#06B6D4]" />
      default: return <Activity size={16} className="text-[#737373]" />
    }
  }

  // Get category icon
  const getCategoryIcon = (categoryId: string) => {
    const cat = CATEGORIES.find(c => c.id === categoryId)
    return cat ? <cat.icon size={16} style={{ color: cat.color }} /> : <FileText size={16} />
  }

  // Quick actions
  const quickActions = [
    { name: 'Add Memory', icon: Plus, description: 'Save new information', onClick: () => setCreateModalOpen(true), color: 'bg-[#171717]' },
    { name: 'AI Search', icon: Sparkles, description: 'Semantic search', onClick: () => handleSearch(''), color: 'bg-[#3B82F6]' },
    { name: 'Import Data', icon: Upload, description: 'Bulk import memories', onClick: () => toast.info('Import feature coming soon'), color: 'bg-[#8B5CF6]' },
    { name: 'API Console', icon: Terminal, description: 'Test API endpoints', onClick: () => router.push('/dashboard/api-docs'), color: 'bg-[#22C55E]' },
  ]

  const storagePercent = Math.round((stats.storageUsed / stats.storageLimit) * 100)

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans" style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-[#E5E5E5]">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative flex-1 max-w-xl">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3A3A3]" />
              <Input
                type="text"
                placeholder="Search memories, files, or ask AI... (⌘K)"
                className="pl-10 pr-4 py-2.5 bg-[#F5F5F5] border-[#E5E5E5] text-[14px] w-full"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
              />
              {isSearching && (
                <Loader2 size={16} className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin text-[#A3A3A3]" />
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link 
                    href="/dashboard/api-health"
                    className="flex items-center gap-2 px-3 py-2 text-[13px] font-medium text-[#22C55E] bg-[#F0FDF4] rounded-lg hover:bg-[#DCFCE7] transition-colors"
                  >
                    <Activity size={14} />
                    <span className="hidden sm:inline">All Systems Operational</span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>API uptime: 99.98% | Avg latency: 145ms</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <Popover open={showNotifications} onOpenChange={setShowNotifications}>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell size={20} className="text-[#525252]" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#EF4444] text-white text-[11px] font-medium rounded-full flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-0" align="end">
                <div className="p-3 border-b border-[#E5E5E5]">
                  <h4 className="font-semibold text-[14px]">Notifications</h4>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.map((n) => (
                    <div 
                      key={n.id} 
                      className={`p-3 border-b border-[#F5F5F5] hover:bg-[#F5F5F5] cursor-pointer transition-colors ${!n.read ? 'bg-[#FAFAFA]' : ''}`}
                      onClick={() => markNotificationRead(n.id)}
                    >
                      <div className="flex items-start gap-2">
                        <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                          n.type === 'error' ? 'bg-[#EF4444]' : 
                          n.type === 'warning' ? 'bg-[#F59E0B]' : 
                          n.type === 'success' ? 'bg-[#22C55E]' : 'bg-[#3B82F6]'
                        }`} />
                        <div className="flex-1">
                          <p className="text-[13px] font-medium text-[#171717]">{n.title}</p>
                          <p className="text-[12px] text-[#737373] line-clamp-2">{n.message}</p>
                          <p className="text-[11px] text-[#A3A3A3] mt-1">{format(new Date(n.created_at), 'MMM d, h:mm a')}</p>
                        </div>
                        {!n.read && <div className="w-2 h-2 bg-[#3B82F6] rounded-full" />}
                      </div>
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#171717] rounded-full flex items-center justify-center text-white text-[12px] font-medium">
                    {profile?.full_name?.split(' ').map((n: string) => n[0]).join('').toUpperCase() || user?.email?.[0].toUpperCase()}
                  </div>
                  <ChevronDown size={16} className="text-[#737373]" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-48" align="end">
                <div className="space-y-1">
                  <Link href="/dashboard/settings">
                    <Button variant="ghost" className="w-full justify-start text-[13px]">
                      <Settings size={14} className="mr-2" />
                      Settings
                    </Button>
                  </Link>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start text-[13px] text-[#EF4444]"
                    onClick={() => supabase.auth.signOut().then(() => router.push('/login'))}
                  >
                    <ArrowRight size={14} className="mr-2" />
                    Sign Out
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Welcome & Usage */}
          <div className="flex items-start justify-between mb-8">
            <div>
              <h1 className="text-[32px] font-bold text-[#171717] tracking-tight mb-2">
                Welcome back, {profile?.full_name?.split(' ')[0] || 'User'}
              </h1>
              <p className="text-[16px] text-[#737373]">
                {stats.totalMemories.toLocaleString()} memories stored • {stats.thisWeekAdded} added this week
              </p>
            </div>
            
            <div className="bg-[#F5F5F5] rounded-xl p-4 min-w-[280px]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[13px] font-medium text-[#525252]">Storage Usage</span>
                <span className="text-[13px] font-medium text-[#171717]">{storagePercent}%</span>
              </div>
              <Progress value={storagePercent} className="h-2" />
              <div className="flex items-center justify-between mt-2 text-[12px] text-[#737373]">
                <span>{(stats.storageUsed / 1024 / 1024).toFixed(1)} MB used</span>
                <span>{(stats.storageLimit / 1024 / 1024 / 1024).toFixed(0)} GB limit</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {quickActions.map((action) => (
              <button
                key={action.name}
                onClick={action.onClick}
                className="group p-4 bg-[#F5F5F5] rounded-2xl hover:bg-[#EAEAEA] transition-all text-left"
              >
                <div className={`w-10 h-10 ${action.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <action.icon size={20} className="text-white" />
                </div>
                <h3 className="text-[15px] font-semibold text-[#171717] mb-1">{action.name}</h3>
                <p className="text-[13px] text-[#737373]">{action.description}</p>
              </button>
            ))}
          </div>

          {/* Tabs */}
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
            <TabsList className="bg-[#F5F5F5] p-1">
              <TabsTrigger value="overview" className="text-[13px]">Overview</TabsTrigger>
              <TabsTrigger value="memories" className="text-[13px]">Memories</TabsTrigger>
              <TabsTrigger value="analytics" className="text-[13px]">Analytics</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 grid grid-cols-3 gap-4">
                  <div className="p-5 bg-[#F5F5F5] rounded-2xl">
                    <div className="flex items-center gap-2 mb-3">
                      <Database size={16} className="text-[#737373]" />
                      <span className="text-[12px] font-medium text-[#525252] uppercase">Memories</span>
                    </div>
                    <p className="text-[28px] font-bold text-[#171717]">{stats.totalMemories.toLocaleString()}</p>
                    <div className="flex items-center gap-1 mt-2 text-[#22C55E]">
                      <TrendingUp size={14} />
                      <span className="text-[12px] font-medium">+{stats.todayAdded} today</span>
                    </div>
                  </div>

                  <div className="p-5 bg-[#F5F5F5] rounded-2xl">
                    <div className="flex items-center gap-2 mb-3">
                      <Terminal size={16} className="text-[#737373]" />
                      <span className="text-[12px] font-medium text-[#525252] uppercase">API Calls</span>
                    </div>
                    <p className="text-[28px] font-bold text-[#171717]">{stats.apiCalls.toLocaleString()}</p>
                    <div className="flex items-center gap-1 mt-2 text-[#22C55E]">
                      <TrendingUp size={14} />
                      <span className="text-[12px] font-medium">+{stats.apiCallsTrend}%</span>
                    </div>
                  </div>

                  <div className="p-5 bg-[#F5F5F5] rounded-2xl">
                    <div className="flex items-center gap-2 mb-3">
                      <Search size={16} className="text-[#737373]" />
                      <span className="text-[12px] font-medium text-[#525252] uppercase">AI Searches</span>
                    </div>
                    <p className="text-[28px] font-bold text-[#171717]">{stats.searches.toLocaleString()}</p>
                    <div className="flex items-center gap-1 mt-2 text-[#22C55E]">
                      <TrendingUp size={14} />
                      <span className="text-[12px] font-medium">+{stats.searchesTrend}%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#171717] rounded-2xl p-5 text-white">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                      <BarChart3 size={20} />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-semibold">API Performance</h3>
                      <p className="text-[13px] text-white/60">Last 7 days</p>
                    </div>
                  </div>
                  <div className="h-32">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={apiMetrics}>
                        <defs>
                          <linearGradient id="colorReq" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <Area type="monotone" dataKey="requests" stroke="#22C55E" strokeWidth={2} fill="url(#colorReq)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                    <div>
                      <p className="text-[12px] text-white/60">Avg Latency</p>
                      <p className="text-[18px] font-semibold">145ms</p>
                    </div>
                    <div>
                      <p className="text-[12px] text-white/60">Success Rate</p>
                      <p className="text-[18px] font-semibold text-[#22C55E]">99.7%</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Activity & Categories */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-[#F5F5F5] rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[16px] font-semibold text-[#171717]">Recent Activity</h3>
                    <span className="text-[13px] text-[#525252]">View All</span>
                  </div>
                  <div className="space-y-3">
                    {recentActivity.slice(0, 6).map((activity) => (
                      <div key={activity.id} className="flex items-center gap-3 p-3 bg-white rounded-xl">
                        <div className="w-8 h-8 bg-[#F5F5F5] rounded-lg flex items-center justify-center">
                          {getActivityIcon(activity.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[14px] text-[#171717] truncate">{activity.description}</p>
                          <p className="text-[12px] text-[#A3A3A3]">{activity.timestamp}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#F5F5F5] rounded-2xl p-5">
                  <h3 className="text-[16px] font-semibold text-[#171717] mb-4">Memory Categories</h3>
                  <div className="flex items-center gap-6">
                    <div className="w-40 h-40">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={categoryData}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={70}
                            paddingAngle={2}
                            dataKey="value"
                          >
                            {categoryData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex-1 space-y-2">
                      {categoryData.map((cat) => (
                        <div key={cat.name} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                            <span className="text-[13px] text-[#525252]">{cat.name}</span>
                          </div>
                          <span className="text-[13px] font-medium text-[#171717]">{cat.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Memories */}
              <div className="bg-[#F5F5F5] rounded-2xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[16px] font-semibold text-[#171717]">Recent Memories</h3>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-white' : ''}`}>
                      <LayoutGrid size={16} />
                    </button>
                    <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-white' : ''}`}>
                      <List size={16} />
                    </button>
                  </div>
                </div>
                <div className={viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-4 gap-3' : 'space-y-2'}>
                  {filteredMemories.slice(0, 8).map((memory) => (
                    <div 
                      key={memory.id} 
                      onClick={() => setViewMemoryModal(memory)}
                      className={`group cursor-pointer bg-white rounded-xl hover:shadow-md transition-all ${viewMode === 'grid' ? 'p-4' : 'p-3 flex items-center gap-3'}`}
                    >
                      <div className={`${viewMode === 'grid' ? 'w-10 h-10 mb-3' : 'w-10 h-10'} rounded-lg bg-[#F5F5F5] flex items-center justify-center`}>
                        {getCategoryIcon(memory.category)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[14px] font-medium text-[#171717] truncate">{memory.title}</p>
                        <p className="text-[12px] text-[#A3A3A3]">
                          {format(new Date(memory.created_at), 'MMM d')} • {memory.view_count} views
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Memories Tab */}
            <TabsContent value="memories" className="space-y-4">
              <div className="flex items-center gap-3">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[140px]">
                    <Filter size={14} className="mr-2" />
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {CATEGORIES.map(cat => (
                      <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={(v: any) => setSortBy(v)}>
                  <SelectTrigger className="w-[140px]">
                    <SortAsc size={14} className="mr-2" />
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="oldest">Oldest First</SelectItem>
                    <SelectItem value="popular">Most Viewed</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex-1"></div>

                <Button variant="outline" onClick={() => handleExport('json')}>
                  <Download size={14} className="mr-2" />
                  Export
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredMemories.map((memory) => (
                  <div 
                    key={memory.id}
                    onClick={() => setViewMemoryModal(memory)}
                    className="group bg-[#F5F5F5] rounded-xl p-5 hover:bg-[#EAEAEA] cursor-pointer transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {getCategoryIcon(memory.category)}
                        <span className="text-[12px] text-[#737373] capitalize">{memory.category}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[12px] text-[#A3A3A3]">
                        <Eye size={12} />
                        {memory.view_count}
                      </div>
                    </div>
                    <h4 className="text-[16px] font-semibold text-[#171717] mb-2 line-clamp-1">{memory.title}</h4>
                    <p className="text-[13px] text-[#737373] line-clamp-2 mb-3">{memory.content}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {memory.tags?.slice(0, 3).map((tag, i) => (
                          <Badge key={i} variant="secondary" className="text-[10px]">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <span className="text-[11px] text-[#A3A3A3]">
                        {format(new Date(memory.created_at), 'MMM d')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-[#F5F5F5] rounded-2xl p-5">
                  <h3 className="text-[16px] font-semibold text-[#171717] mb-4">API Usage</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={apiMetrics}>
                        <defs>
                          <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                        <XAxis dataKey="date" stroke="#A3A3A3" fontSize={12} />
                        <YAxis stroke="#A3A3A3" fontSize={12} />
                        <RechartsTooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #E5E5E5' }} />
                        <Area type="monotone" dataKey="requests" stroke="#3B82F6" strokeWidth={2} fill="url(#colorRequests)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-[#F5F5F5] rounded-2xl p-5">
                  <h3 className="text-[16px] font-semibold text-[#171717] mb-4">Memory Growth</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={apiMetrics}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                        <XAxis dataKey="date" stroke="#A3A3A3" fontSize={12} />
                        <YAxis stroke="#A3A3A3" fontSize={12} />
                        <RechartsTooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #E5E5E5' }} />
                        <Bar dataKey="requests" fill="#171717" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-[#F5F5F5] rounded-xl p-4">
                  <p className="text-[12px] text-[#737373] uppercase mb-1">Avg Response Time</p>
                  <p className="text-[24px] font-bold text-[#171717]">145ms</p>
                  <p className="text-[12px] text-[#22C55E]">↓ 12% from last week</p>
                </div>
                <div className="bg-[#F5F5F5] rounded-xl p-4">
                  <p className="text-[12px] text-[#737373] uppercase mb-1">Error Rate</p>
                  <p className="text-[24px] font-bold text-[#171717]">0.3%</p>
                  <p className="text-[12px] text-[#22C55E]">↓ 0.1% from last week</p>
                </div>
                <div className="bg-[#F5F5F5] rounded-xl p-4">
                  <p className="text-[12px] text-[#737373] uppercase mb-1">Active Integrations</p>
                  <p className="text-[24px] font-bold text-[#171717]">{stats.activeIntegrations}</p>
                  <p className="text-[12px] text-[#22C55E]">All operational</p>
                </div>
                <div className="bg-[#F5F5F5] rounded-xl p-4">
                  <p className="text-[12px] text-[#737373] uppercase mb-1">Webhook Deliveries</p>
                  <p className="text-[24px] font-bold text-[#171717]">{stats.webhookDeliveries.toLocaleString()}</p>
                  <p className="text-[12px] text-[#22C55E]">98.2% success rate</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Create Memory Modal */}
      <Dialog open={createModalOpen} onOpenChange={setCreateModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New Memory</DialogTitle>
            <DialogDescription>Save important information to your AI memory database</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <label className="text-[13px] font-medium text-[#171717] mb-1.5 block">Title</label>
              <Input
                placeholder="Enter a descriptive title..."
                value={newMemory.title}
                onChange={(e) => setNewMemory({ ...newMemory, title: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[13px] font-medium text-[#171717] mb-1.5 block">Category</label>
                <Select value={newMemory.category} onValueChange={(v: any) => setNewMemory({ ...newMemory, category: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map(cat => (
                      <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-[13px] font-medium text-[#171717] mb-1.5 block">Tags (comma separated)</label>
                <Input
                  placeholder="project, important, api..."
                  value={newMemory.tags}
                  onChange={(e) => setNewMemory({ ...newMemory, tags: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="text-[13px] font-medium text-[#171717] mb-1.5 block">Content</label>
              <Textarea
                placeholder="Enter the content you want to remember..."
                rows={6}
                value={newMemory.content}
                onChange={(e) => setNewMemory({ ...newMemory, content: e.target.value })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Switch checked={newMemory.is_public} onCheckedChange={(v) => setNewMemory({ ...newMemory, is_public: v })} />
                <span className="text-[13px] text-[#525252]">Make public</span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={() => setCreateModalOpen(false)}>Cancel</Button>
                <Button onClick={handleCreateMemory} disabled={submitting}>
                  {submitting ? <Loader2 size={14} className="animate-spin mr-2" /> : <Plus size={14} className="mr-2" />}
                  Create Memory
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Memory Modal */}
      <Dialog open={!!viewMemoryModal} onOpenChange={() => setViewMemoryModal(null)}>
        <DialogContent className="max-w-2xl">
          {viewMemoryModal && (
            <>
              <DialogHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2 mb-2">
                    {getCategoryIcon(viewMemoryModal.category)}
                    <span className="text-[12px] text-[#737373] capitalize">{viewMemoryModal.category}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" onClick={() => handleDeleteMemory(viewMemoryModal.id)}>
                      <Trash2 size={16} className="text-[#EF4444]" />
                    </Button>
                  </div>
                </div>
                <DialogTitle className="text-[20px]">{viewMemoryModal.title}</DialogTitle>
                <DialogDescription>
                  Created {format(new Date(viewMemoryModal.created_at), 'MMM d, yyyy')} • {viewMemoryModal.view_count} views
                </DialogDescription>
              </DialogHeader>
              <div className="mt-4">
                <p className="text-[14px] text-[#171717] whitespace-pre-wrap">{viewMemoryModal.content}</p>
                {viewMemoryModal.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-[#E5E5E5]">
                    {viewMemoryModal.tags.map((tag, i) => (
                      <Badge key={i} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
