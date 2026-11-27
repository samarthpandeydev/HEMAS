'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft,
  Plus,
  Check,
  X,
  RefreshCw,
  ExternalLink,
  Settings,
  Database,
  MessageSquare,
  Calendar,
  Mail,
  Github,
  Slack,
  Trello,
  FileText,
  Cloud,
  Code2,
  Zap,
  MoreHorizontal,
  Trash2,
  ToggleLeft,
  ToggleRight
} from 'lucide-react'
import Link from 'next/link'

interface Integration {
  id: string
  name: string
  description: string
  icon: any
  category: string
  connected: boolean
  lastSync?: string
  apiKey?: string
  status?: 'active' | 'error' | 'paused'
}

const availableIntegrations: Integration[] = [
  {
    id: 'google-workspace',
    name: 'Google Workspace',
    description: 'Sync emails, calendar events, and documents',
    icon: Database,
    category: 'Productivity',
    connected: true,
    lastSync: '2 minutes ago',
    status: 'active'
  },
  {
    id: 'slack',
    name: 'Slack',
    description: 'Capture conversations and team knowledge',
    icon: MessageSquare,
    category: 'Communication',
    connected: true,
    lastSync: '5 minutes ago',
    status: 'active'
  },
  {
    id: 'github',
    name: 'GitHub',
    description: 'Index code repositories and pull requests',
    icon: Code2,
    category: 'Development',
    connected: false
  },
  {
    id: 'notion',
    name: 'Notion',
    description: 'Import and sync your Notion workspaces',
    icon: FileText,
    category: 'Productivity',
    connected: false
  },
  {
    id: 'gmail',
    name: 'Gmail',
    description: 'Automatically categorize and store important emails',
    icon: Mail,
    category: 'Communication',
    connected: true,
    lastSync: '10 minutes ago',
    status: 'active'
  },
  {
    id: 'calendar',
    name: 'Google Calendar',
    description: 'Store meeting notes and event context',
    icon: Calendar,
    category: 'Productivity',
    connected: true,
    lastSync: '1 hour ago',
    status: 'active'
  },
  {
    id: 'trello',
    name: 'Trello',
    description: 'Capture project cards and board updates',
    icon: Trello,
    category: 'Project Management',
    connected: false
  },
  {
    id: 'openai',
    name: 'OpenAI',
    description: 'Enhanced AI processing and embeddings',
    icon: Cloud,
    category: 'AI Services',
    connected: true,
    lastSync: 'Just now',
    status: 'active'
  },
  {
    id: 'zapier',
    name: 'Zapier',
    description: 'Connect 5000+ apps with automated workflows',
    icon: Zap,
    category: 'Automation',
    connected: false
  },
  {
    id: 'dropbox',
    name: 'Dropbox',
    description: 'Sync and index your Dropbox files',
    icon: Database,
    category: 'Storage',
    connected: false
  },
]

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState<Integration[]>([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null)
  const [showConnectModal, setShowConnectModal] = useState(false)
  
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const fetchIntegrations = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }

      // In production, fetch from integrations table
      // const { data } = await supabase.from('integrations').select('*').eq('user_id', user.id)
      
      setIntegrations(availableIntegrations)
      setLoading(false)
    }

    fetchIntegrations()
  }, [])

  const categories = ['All', ...Array.from(new Set(integrations.map(i => i.category)))]

  const filteredIntegrations = integrations.filter(integration => {
    const matchesCategory = activeCategory === 'All' || integration.category === activeCategory
    const matchesSearch = integration.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         integration.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const connectedCount = integrations.filter(i => i.connected).length

  const handleConnect = async (integration: Integration) => {
    if (integration.connected) {
      // Disconnect
      setIntegrations(integrations.map(i => 
        i.id === integration.id ? { ...i, connected: false, status: undefined } : i
      ))
    } else {
      // Show connect modal or connect directly
      setSelectedIntegration(integration)
      setShowConnectModal(true)
    }
  }

  const confirmConnect = () => {
    if (selectedIntegration) {
      setIntegrations(integrations.map(i => 
        i.id === selectedIntegration.id 
          ? { ...i, connected: true, status: 'active', lastSync: 'Just now' } 
          : i
      ))
    }
    setShowConnectModal(false)
    setSelectedIntegration(null)
  }

  const toggleIntegration = (id: string) => {
    setIntegrations(integrations.map(i => {
      if (i.id === id) {
        const newStatus = i.status === 'active' ? 'paused' : 'active'
        return { ...i, status: newStatus }
      }
      return i
    }))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <RefreshCw className="animate-spin h-8 w-8 text-[#171717]" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>
      {/* Header */}
      <div className="border-b border-[#E5E5E5] px-8 py-6">
        <div className="flex items-center gap-4 mb-4">
          <Link 
            href="/dashboard" 
            className="flex items-center gap-2 text-[#737373] hover:text-[#171717] transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="text-[14px]">Back to Dashboard</span>
          </Link>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#171717] rounded-xl flex items-center justify-center">
              <Zap size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-[28px] font-bold text-[#171717]">Integrations</h1>
              <p className="text-[16px] text-[#737373] mt-1">
                {connectedCount} of {integrations.length} integrations connected
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-[#F5F5F5] rounded-lg border border-[#E5E5E5] min-w-[280px]">
              <Database size={16} className="text-[#A3A3A3]" />
              <input 
                type="text" 
                placeholder="Search integrations..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent flex-1 text-[14px] text-[#171717] placeholder:text-[#A3A3A3] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-8">
        {/* Category Filter */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-lg text-[14px] font-medium whitespace-nowrap transition-colors ${
                activeCategory === category
                  ? 'bg-[#171717] text-white'
                  : 'bg-[#F5F5F5] text-[#525252] hover:bg-[#E5E5E5]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Connected Section */}
        {integrations.some(i => i.connected) && (
          <section className="mb-10">
            <h2 className="text-[18px] font-semibold text-[#171717] mb-4 flex items-center gap-2">
              <Check size={20} className="text-[#22C55E]" />
              Connected ({connectedCount})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredIntegrations.filter(i => i.connected).map((integration) => (
                <div 
                  key={integration.id}
                  className="bg-[#F5F5F5] rounded-2xl p-5 border-2 border-[#22C55E]/20"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                      <integration.icon size={24} className="text-[#171717]" />
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => toggleIntegration(integration.id)}
                        className="p-1.5 hover:bg-[#E5E5E5] rounded-lg transition-colors"
                      >
                        {integration.status === 'active' ? (
                          <ToggleRight size={22} className="text-[#22C55E]" />
                        ) : (
                          <ToggleLeft size={22} className="text-[#9CA3AF]" />
                        )}
                      </button>
                      <button className="p-1.5 hover:bg-[#FEE2E2] rounded-lg transition-colors">
                        <Trash2 size={18} className="text-[#EF4444]" />
                      </button>
                    </div>
                  </div>
                  
                  <h3 className="text-[16px] font-semibold text-[#171717] mb-1">{integration.name}</h3>
                  <p className="text-[13px] text-[#737373] mb-4">{integration.description}</p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-[#E5E5E5]">
                    <span className="text-[12px] text-[#22C55E] font-medium flex items-center gap-1">
                      <Check size={12} />
                      {integration.status === 'active' ? 'Active' : 'Paused'}
                    </span>
                    <span className="text-[12px] text-[#A3A3A3]">
                      Synced {integration.lastSync}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Available Integrations */}
        <section>
          <h2 className="text-[18px] font-semibold text-[#171717] mb-4">
            Available ({filteredIntegrations.filter(i => !i.connected).length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredIntegrations.filter(i => !i.connected).map((integration) => (
              <div 
                key={integration.id}
                className="bg-[#F5F5F5] rounded-2xl p-5 hover:bg-[#EAEAEA] transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <integration.icon size={24} className="text-[#171717]" />
                  </div>
                  <span className="text-[11px] font-medium text-[#A3A3A3] bg-white px-2 py-1 rounded-full">
                    {integration.category}
                  </span>
                </div>
                
                <h3 className="text-[16px] font-semibold text-[#171717] mb-1">{integration.name}</h3>
                <p className="text-[13px] text-[#737373] mb-4">{integration.description}</p>
                
                <button
                  onClick={() => handleConnect(integration)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-[#E5E5E5] rounded-lg text-[14px] font-medium text-[#171717] hover:bg-[#171717] hover:text-white hover:border-[#171717] transition-all"
                >
                  <Plus size={16} />
                  Connect
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Custom Integration CTA */}
        <div className="mt-12 p-6 bg-[#171717] rounded-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <Code2 size={24} className="text-white" />
              </div>
              <div>
                <h3 className="text-[18px] font-semibold text-white">Build Custom Integration</h3>
                <p className="text-[14px] text-white/60 mt-1">Use our API to build your own integration</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link 
                href="/dashboard/api-docs"
                className="px-5 py-2.5 bg-white/10 text-white rounded-lg font-medium hover:bg-white/20 transition-colors"
              >
                View API Docs
              </Link>
              <Link 
                href="/dashboard/api-health"
                className="px-5 py-2.5 bg-white text-[#171717] rounded-lg font-medium hover:bg-[#F5F5F5] transition-colors"
              >
                Check API Status
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Connect Modal */}
      {showConnectModal && selectedIntegration && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md">
            <div className="p-6 border-b border-[#E5E5E5]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#F5F5F5] rounded-xl flex items-center justify-center">
                  <selectedIntegration.icon size={24} className="text-[#171717]" />
                </div>
                <div>
                  <h2 className="text-[20px] font-bold text-[#171717]">Connect {selectedIntegration.name}</h2>
                  <p className="text-[14px] text-[#737373]">{selectedIntegration.category}</p>
                </div>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <p className="text-[14px] text-[#525252]">
                This will allow StateLayer to access your {selectedIntegration.name} data and automatically sync it to your AI memory database.
              </p>
              
              <div className="bg-[#F5F5F5] rounded-xl p-4 space-y-2">
                <h4 className="text-[13px] font-semibold text-[#171717]">Permissions Required:</h4>
                <ul className="text-[13px] text-[#525252] space-y-1">
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#22C55E]" />
                    Read access to your data
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#22C55E]" />
                    Real-time webhook notifications
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#22C55E]" />
                    Sync historical data (last 30 days)
                  </li>
                </ul>
              </div>

              <div className="bg-[#FFFBEB] rounded-xl p-4 border border-[#FDE68A]">
                <p className="text-[13px] text-[#92400E]">
                  <strong>Note:</strong> You can revoke access at any time from your {selectedIntegration.name} settings or disconnect here.
                </p>
              </div>
            </div>

            <div className="p-6 border-t border-[#E5E5E5] flex items-center justify-end gap-3">
              <button 
                onClick={() => setShowConnectModal(false)}
                className="px-4 py-2 text-[14px] font-medium text-[#525252] hover:text-[#171717] transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmConnect}
                className="px-6 py-2 bg-[#171717] text-white rounded-lg font-medium hover:bg-[#333] transition-colors"
              >
                Connect Integration
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
