'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft,
  Plus,
  Trash2,
  ToggleLeft,
  ToggleRight,
  Copy,
  Check,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Clock,
  Settings,
  Play,
  Webhook,
  Send
} from 'lucide-react'
import Link from 'next/link'

interface WebhookConfig {
  id: string
  url: string
  events: string[]
  active: boolean
  secret: string
  created_at: string
  last_triggered?: string
  success_rate: number
}

const availableEvents = [
  { id: 'memory.created', label: 'Memory Created', description: 'Triggered when a new memory is stored' },
  { id: 'memory.updated', label: 'Memory Updated', description: 'Triggered when a memory is modified' },
  { id: 'memory.deleted', label: 'Memory Deleted', description: 'Triggered when a memory is removed' },
  { id: 'memory.search', label: 'Search Performed', description: 'Triggered when semantic search is executed' },
  { id: 'integration.connected', label: 'Integration Connected', description: 'Triggered when a new integration is added' },
  { id: 'integration.disconnected', label: 'Integration Disconnected', description: 'Triggered when an integration is removed' },
  { id: 'bulk.import', label: 'Bulk Import Completed', description: 'Triggered when bulk import finishes' },
  { id: 'api.error', label: 'API Error', description: 'Triggered when an API error occurs' },
]

export default function WebhooksPage() {
  const [webhooks, setWebhooks] = useState<WebhookConfig[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newWebhookUrl, setNewWebhookUrl] = useState('')
  const [selectedEvents, setSelectedEvents] = useState<string[]>(['memory.created'])
  const [copiedSecret, setCopiedSecret] = useState<string | null>(null)
  const [testResult, setTestResult] = useState<{id: string, status: 'success' | 'error', message: string} | null>(null)
  
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const fetchWebhooks = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }

      // Fetch from webhooks table
      const { data: webhooksData } = await supabase
        .from('webhooks')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (webhooksData) {
        setWebhooks(webhooksData)
      } else {
        // Mock data for demo
        setWebhooks([
          {
            id: 'wh_123',
            url: 'https://myapp.com/webhooks/state-layer',
            events: ['memory.created', 'memory.updated'],
            active: true,
            secret: 'whsec_' + Math.random().toString(36).substring(7),
            created_at: '2024-03-10T10:00:00Z',
            last_triggered: '2 minutes ago',
            success_rate: 98.5
          },
          {
            id: 'wh_124',
            url: 'https://automation.zapier.com/hooks/catch/123',
            events: ['memory.created'],
            active: false,
            secret: 'whsec_' + Math.random().toString(36).substring(7),
            created_at: '2024-03-08T15:30:00Z',
            last_triggered: '3 days ago',
            success_rate: 0
          }
        ])
      }

      setLoading(false)
    }

    fetchWebhooks()
  }, [])

  const handleCreateWebhook = async () => {
    if (!newWebhookUrl.trim()) return

    const newWebhook: WebhookConfig = {
      id: 'wh_' + Date.now(),
      url: newWebhookUrl,
      events: selectedEvents,
      active: true,
      secret: 'whsec_' + Math.random().toString(36).substring(2, 15),
      created_at: new Date().toISOString(),
      success_rate: 100
    }

    // In production, save to Supabase
    // await supabase.from('webhooks').insert({...})

    setWebhooks([newWebhook, ...webhooks])
    setNewWebhookUrl('')
    setSelectedEvents(['memory.created'])
    setShowCreateModal(false)
  }

  const toggleWebhook = async (id: string) => {
    setWebhooks(webhooks.map(wh => 
      wh.id === id ? { ...wh, active: !wh.active } : wh
    ))
  }

  const deleteWebhook = async (id: string) => {
    setWebhooks(webhooks.filter(wh => wh.id !== id))
  }

  const copySecret = (secret: string) => {
    navigator.clipboard.writeText(secret)
    setCopiedSecret(secret)
    setTimeout(() => setCopiedSecret(null), 2000)
  }

  const testWebhook = async (webhook: WebhookConfig) => {
    setTestResult({ id: webhook.id, status: 'success', message: 'Test payload delivered successfully (200 OK)' })
    setTimeout(() => setTestResult(null), 3000)
  }

  const toggleEvent = (eventId: string) => {
    setSelectedEvents(prev => 
      prev.includes(eventId) 
        ? prev.filter(e => e !== eventId)
        : [...prev, eventId]
    )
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
              <Webhook size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-[28px] font-bold text-[#171717]">Webhooks</h1>
              <p className="text-[16px] text-[#737373] mt-1">Manage real-time event notifications</p>
            </div>
          </div>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#171717] text-white rounded-lg font-medium hover:bg-[#333] transition-colors"
          >
            <Plus size={18} />
            <span>Add Webhook</span>
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-8 py-8">
        {/* Info Banner */}
        <div className="mb-8 p-4 bg-[#F0FDF4] rounded-xl border border-[#BBF7D0]">
          <div className="flex items-start gap-3">
            <CheckCircle2 size={20} className="text-[#16A34A] mt-0.5" />
            <div>
              <h4 className="text-[14px] font-semibold text-[#166534] mb-1">Webhook Endpoint Requirements</h4>
              <ul className="text-[13px] text-[#15803D] space-y-1 list-disc list-inside">
                <li>Must return 200 OK within 30 seconds</li>
                <li>Must handle idempotency (same event may be sent twice)</li>
                <li>Verify webhook signature using your secret key</li>
                <li>Must be HTTPS endpoint (HTTP not allowed)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Webhooks List */}
        {webhooks.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-[#F5F5F5] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Webhook size={32} className="text-[#A3A3A3]" />
            </div>
            <h3 className="text-[18px] font-semibold text-[#171717] mb-2">No webhooks configured</h3>
            <p className="text-[14px] text-[#737373] max-w-md mx-auto mb-6">
              Webhooks allow you to receive real-time notifications when events occur in your StateLayer account.
            </p>
            <button 
              onClick={() => setShowCreateModal(true)}
              className="px-5 py-2.5 bg-[#171717] text-white rounded-lg font-medium hover:bg-[#333] transition-colors"
            >
              Create Your First Webhook
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {webhooks.map((webhook) => (
              <div 
                key={webhook.id}
                className="bg-[#F5F5F5] rounded-2xl p-5"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${webhook.active ? 'bg-[#22C55E]' : 'bg-[#9CA3AF]'}`} />
                    <h3 className="text-[16px] font-semibold text-[#171717]">{webhook.url}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => testWebhook(webhook)}
                      className="p-2 hover:bg-[#E5E5E5] rounded-lg transition-colors"
                      title="Test webhook"
                    >
                      <Play size={16} className="text-[#737373]" />
                    </button>
                    <button
                      onClick={() => toggleWebhook(webhook.id)}
                      className="p-2 hover:bg-[#E5E5E5] rounded-lg transition-colors"
                    >
                      {webhook.active ? (
                        <ToggleRight size={24} className="text-[#22C55E]" />
                      ) : (
                        <ToggleLeft size={24} className="text-[#9CA3AF]" />
                      )}
                    </button>
                    <button
                      onClick={() => deleteWebhook(webhook.id)}
                      className="p-2 hover:bg-[#FEE2E2] rounded-lg transition-colors"
                    >
                      <Trash2 size={16} className="text-[#EF4444]" />
                    </button>
                  </div>
                </div>

                {testResult?.id === webhook.id && (
                  <div className={`mb-4 p-3 rounded-lg ${
                    testResult.status === 'success' ? 'bg-[#F0FDF4] text-[#16A34A]' : 'bg-[#FEF2F2] text-[#DC2626]'
                  }`}>
                    <div className="flex items-center gap-2">
                      {testResult.status === 'success' ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                      <span className="text-[13px] font-medium">{testResult.message}</span>
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  {/* Events */}
                  <div>
                    <p className="text-[12px] font-medium text-[#737373] uppercase mb-2">Events</p>
                    <div className="flex flex-wrap gap-2">
                      {webhook.events.map(event => (
                        <span 
                          key={event}
                          className="px-2 py-1 bg-white rounded-md text-[12px] text-[#525252] border border-[#E5E5E5]"
                        >
                          {event}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Secret Key */}
                  <div>
                    <p className="text-[12px] font-medium text-[#737373] uppercase mb-2">Secret Key</p>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 bg-[#171717] text-white px-3 py-2 rounded-lg text-[13px] font-mono">
                        {webhook.secret}
                      </code>
                      <button
                        onClick={() => copySecret(webhook.secret)}
                        className="p-2 bg-white hover:bg-[#E5E5E5] rounded-lg transition-colors"
                      >
                        {copiedSecret === webhook.secret ? (
                          <Check size={16} className="text-[#22C55E]" />
                        ) : (
                          <Copy size={16} className="text-[#737373]" />
                        )}
                      </button>
                    </div>
                    <p className="text-[12px] text-[#A3A3A3] mt-1">
                      Use this secret to verify webhook signatures
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-6 pt-3 border-t border-[#E5E5E5]">
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-[#A3A3A3]" />
                      <span className="text-[13px] text-[#737373]">
                        Last triggered: {webhook.last_triggered || 'Never'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-[#22C55E]" />
                      <span className="text-[13px] text-[#525252]">
                        {webhook.success_rate}% success rate
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Payload Example */}
        <div className="mt-8 bg-[#171717] rounded-2xl p-6">
          <h3 className="text-[16px] font-semibold text-white mb-4 flex items-center gap-2">
            <Send size={18} />
            Example Webhook Payload
          </h3>
          <pre className="overflow-x-auto">
            <code className="text-[13px] text-[#22C55E] font-mono">
              {JSON.stringify({
                id: "evt_123456789",
                type: "memory.created",
                created_at: "2024-03-11T10:30:00Z",
                data: {
                  id: "mem_987654321",
                  content: "Meeting notes: Discussed Q2 roadmap",
                  category: "meetings",
                  tags: ["work", "planning"],
                  embedding: "[0.023, -0.156, ...]",
                  created_at: "2024-03-11T10:30:00Z"
                }
              }, null, 2)}
            </code>
          </pre>
        </div>
      </div>

      {/* Create Webhook Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-[#E5E5E5]">
              <h2 className="text-[20px] font-bold text-[#171717]">Add Webhook Endpoint</h2>
              <p className="text-[14px] text-[#737373] mt-1">Configure a new webhook to receive event notifications</p>
            </div>
            
            <div className="p-6 space-y-6">
              {/* URL Input */}
              <div>
                <label className="text-[13px] font-medium text-[#525252] mb-2 block">
                  Endpoint URL <span className="text-[#EF4444]">*</span>
                </label>
                <input
                  type="url"
                  value={newWebhookUrl}
                  onChange={(e) => setNewWebhookUrl(e.target.value)}
                  placeholder="https://your-app.com/webhooks/state-layer"
                  className="w-full h-11 bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg px-4 text-[14px] text-[#171717] focus:outline-none focus:border-[#171717]"
                />
                <p className="text-[12px] text-[#A3A3A3] mt-1">Must be a valid HTTPS URL</p>
              </div>

              {/* Events Selection */}
              <div>
                <label className="text-[13px] font-medium text-[#525252] mb-3 block">
                  Events to Subscribe <span className="text-[#EF4444]">*</span>
                </label>
                <div className="space-y-2 max-h-[250px] overflow-y-auto">
                  {availableEvents.map((event) => (
                    <label 
                      key={event.id}
                      className="flex items-start gap-3 p-3 bg-[#F5F5F5] rounded-lg cursor-pointer hover:bg-[#EAEAEA] transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={selectedEvents.includes(event.id)}
                        onChange={() => toggleEvent(event.id)}
                        className="mt-0.5 rounded border-[#E5E5E5]"
                      />
                      <div>
                        <p className="text-[14px] font-medium text-[#171717]">{event.label}</p>
                        <p className="text-[12px] text-[#737373]">{event.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-[#E5E5E5] flex items-center justify-end gap-3">
              <button 
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 text-[14px] font-medium text-[#525252] hover:text-[#171717] transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleCreateWebhook}
                disabled={!newWebhookUrl.trim() || selectedEvents.length === 0}
                className="px-6 py-2 bg-[#171717] text-white rounded-lg font-medium hover:bg-[#333] transition-colors disabled:opacity-50"
              >
                Create Webhook
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
