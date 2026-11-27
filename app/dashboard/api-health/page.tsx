'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { 
  Activity, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  RefreshCw,
  Server,
  Database,
  Globe,
  Clock,
  Zap,
  TrendingUp,
  TrendingDown,
  Minus,
  ArrowLeft
} from 'lucide-react'
import Link from 'next/link'

interface ServiceStatus {
  name: string
  status: 'operational' | 'degraded' | 'down' | 'maintenance'
  uptime: number
  latency: number
  lastChecked: string
}

interface ApiMetrics {
  totalRequests: number
  successRate: number
  avgLatency: number
  errorsToday: number
}

export default function ApiHealthPage() {
  const [services, setServices] = useState<ServiceStatus[]>([])
  const [metrics, setMetrics] = useState<ApiMetrics | null>(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())
  const [autoRefresh, setAutoRefresh] = useState(true)
  
  const router = useRouter()
  const supabase = createClient()

  const fetchHealthData = async () => {
    // Simulate API health checks - in production these would be real endpoints
    const mockServices: ServiceStatus[] = [
      { 
        name: 'API Gateway', 
        status: 'operational', 
        uptime: 99.98, 
        latency: 45,
        lastChecked: 'Just now'
      },
      { 
        name: 'Memory Service', 
        status: 'operational', 
        uptime: 99.95, 
        latency: 120,
        lastChecked: 'Just now'
      },
      { 
        name: 'Database (PostgreSQL)', 
        status: 'operational', 
        uptime: 99.99, 
        latency: 15,
        lastChecked: 'Just now'
      },
      { 
        name: 'Vector Store (Pinecone)', 
        status: 'operational', 
        uptime: 99.97, 
        latency: 85,
        lastChecked: 'Just now'
      },
      { 
        name: 'Authentication (Supabase)', 
        status: 'operational', 
        uptime: 99.99, 
        latency: 25,
        lastChecked: 'Just now'
      },
      { 
        name: 'File Storage', 
        status: 'operational', 
        uptime: 99.96, 
        latency: 180,
        lastChecked: 'Just now'
      },
      { 
        name: 'Webhook Service', 
        status: 'degraded', 
        uptime: 98.50, 
        latency: 450,
        lastChecked: 'Just now'
      },
      { 
        name: 'AI Processing (OpenAI)', 
        status: 'operational', 
        uptime: 99.90, 
        latency: 850,
        lastChecked: 'Just now'
      },
    ]

    const mockMetrics: ApiMetrics = {
      totalRequests: 1245893,
      successRate: 99.7,
      avgLatency: 145,
      errorsToday: 23
    }

    setServices(mockServices)
    setMetrics(mockMetrics)
    setLastUpdated(new Date())
    setLoading(false)
  }

  useEffect(() => {
    fetchHealthData()

    if (autoRefresh) {
      const interval = setInterval(fetchHealthData, 30000) // Auto refresh every 30s
      return () => clearInterval(interval)
    }
  }, [autoRefresh])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return 'bg-[#22C55E]'
      case 'degraded': return 'bg-[#F59E0B]'
      case 'down': return 'bg-[#EF4444]'
      case 'maintenance': return 'bg-[#6366F1]'
      default: return 'bg-[#9CA3AF]'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational': return <CheckCircle2 size={20} className="text-[#22C55E]" />
      case 'degraded': return <AlertCircle size={20} className="text-[#F59E0B]" />
      case 'down': return <XCircle size={20} className="text-[#EF4444]" />
      case 'maintenance': return <Clock size={20} className="text-[#6366F1]" />
      default: return <Minus size={20} className="text-[#9CA3AF]" />
    }
  }

  const getLatencyColor = (latency: number) => {
    if (latency < 100) return 'text-[#22C55E]'
    if (latency < 300) return 'text-[#F59E0B]'
    return 'text-[#EF4444]'
  }

  const overallStatus = services.every(s => s.status === 'operational') 
    ? 'All Systems Operational' 
    : services.some(s => s.status === 'down')
    ? 'Partial Outage'
    : 'Degraded Performance'

  const overallStatusColor = services.every(s => s.status === 'operational')
    ? 'bg-[#22C55E]'
    : services.some(s => s.status === 'down')
    ? 'bg-[#EF4444]'
    : 'bg-[#F59E0B]'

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
          <div>
            <h1 className="text-[28px] font-bold text-[#171717]">API Health & Status</h1>
            <p className="text-[16px] text-[#737373] mt-1">Real-time monitoring of StateLayer AI Memory Service infrastructure</p>
          </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-[14px] text-[#525252] cursor-pointer">
              <input 
                type="checkbox" 
                checked={autoRefresh}
                onChange={(e) => setAutoRefresh(e.target.checked)}
                className="rounded border-[#E5E5E5]"
              />
              Auto-refresh (30s)
            </label>
            <button 
              onClick={fetchHealthData}
              className="flex items-center gap-2 px-4 py-2 bg-[#171717] text-white rounded-lg font-medium hover:bg-[#333] transition-colors"
            >
              <RefreshCw size={18} />
              <span>Refresh Now</span>
            </button>
          </div>
        </div>
        <p className="text-[13px] text-[#A3A3A3] mt-2">
          Last updated: {lastUpdated.toLocaleTimeString()}
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-8 space-y-8">
        {/* Overall Status Banner */}
        <div className={`${overallStatusColor} rounded-2xl p-6 text-white`}>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
              <Activity size={32} />
            </div>
            <div>
              <h2 className="text-[24px] font-bold">{overallStatus}</h2>
              <p className="text-white/80 text-[14px]">
                {services.filter(s => s.status === 'operational').length} of {services.length} services running smoothly
              </p>
            </div>
          </div>
        </div>

        {/* Metrics Cards */}
        {metrics && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-[#F5F5F5] rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Zap size={18} className="text-[#737373]" />
                <span className="text-[13px] font-medium text-[#525252]">Total Requests (24h)</span>
              </div>
              <p className="text-[28px] font-bold text-[#171717]">{metrics.totalRequests.toLocaleString()}</p>
              <div className="flex items-center gap-1 mt-2 text-[#22C55E]">
                <TrendingUp size={14} />
                <span className="text-[12px] font-medium">+12.5%</span>
              </div>
            </div>

            <div className="bg-[#F5F5F5] rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 size={18} className="text-[#737373]" />
                <span className="text-[13px] font-medium text-[#525252]">Success Rate</span>
              </div>
              <p className="text-[28px] font-bold text-[#171717]">{metrics.successRate}%</p>
              <div className="flex items-center gap-1 mt-2 text-[#22C55E]">
                <TrendingUp size={14} />
                <span className="text-[12px] font-medium">+0.3%</span>
              </div>
            </div>

            <div className="bg-[#F5F5F5] rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Clock size={18} className="text-[#737373]" />
                <span className="text-[13px] font-medium text-[#525252]">Avg Latency</span>
              </div>
              <p className="text-[28px] font-bold text-[#171717]">{metrics.avgLatency}ms</p>
              <div className="flex items-center gap-1 mt-2 text-[#EF4444]">
                <TrendingDown size={14} />
                <span className="text-[12px] font-medium">+15ms</span>
              </div>
            </div>

            <div className="bg-[#F5F5F5] rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <XCircle size={18} className="text-[#737373]" />
                <span className="text-[13px] font-medium text-[#525252]">Errors Today</span>
              </div>
              <p className="text-[28px] font-bold text-[#171717]">{metrics.errorsToday}</p>
              <div className="flex items-center gap-1 mt-2 text-[#22C55E]">
                <TrendingDown size={14} />
                <span className="text-[12px] font-medium">-8 from yesterday</span>
              </div>
            </div>
          </div>
        )}

        {/* Services Status Table */}
        <section className="bg-[#F5F5F5] rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-[#E5E5E5]">
            <h2 className="text-[18px] font-semibold text-[#171717]">Service Status</h2>
            <p className="text-[13px] text-[#737373] mt-1">Individual component health monitoring</p>
          </div>
          
          <div className="divide-y divide-[#E5E5E5]">
            {services.map((service) => (
              <div 
                key={service.name}
                className="flex items-center justify-between p-4 hover:bg-[#EAEAEA] transition-colors"
              >
                <div className="flex items-center gap-4">
                  {getStatusIcon(service.status)}
                  <div>
                    <h3 className="text-[15px] font-medium text-[#171717]">{service.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`w-2 h-2 rounded-full ${getStatusColor(service.status)}`} />
                      <span className="text-[13px] text-[#737373] capitalize">{service.status}</span>
                      <span className="text-[13px] text-[#A3A3A3]">• Checked {service.lastChecked}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-8">
                  <div className="text-right">
                    <p className="text-[13px] text-[#525252] font-medium">{service.uptime}%</p>
                    <p className="text-[11px] text-[#A3A3A3]">Uptime (30d)</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-[13px] font-medium ${getLatencyColor(service.latency)}`}>
                      {service.latency}ms
                    </p>
                    <p className="text-[11px] text-[#A3A3A3]">Latency</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Status Legend */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2 p-3 bg-[#F0FDF4] rounded-lg border border-[#BBF7D0]">
            <div className="w-3 h-3 rounded-full bg-[#22C55E]" />
            <span className="text-[13px] text-[#166534] font-medium">Operational</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-[#FFFBEB] rounded-lg border border-[#FDE68A]">
            <div className="w-3 h-3 rounded-full bg-[#F59E0B]" />
            <span className="text-[13px] text-[#92400E] font-medium">Degraded</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-[#FEF2F2] rounded-lg border border-[#FECACA]">
            <div className="w-3 h-3 rounded-full bg-[#EF4444]" />
            <span className="text-[13px] text-[#991B1B] font-medium">Down</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-[#EEF2FF] rounded-lg border border-[#C7D2FE]">
            <div className="w-3 h-3 rounded-full bg-[#6366F1]" />
            <span className="text-[13px] text-[#3730A3] font-medium">Maintenance</span>
          </div>
        </div>

        {/* API Endpoints Health */}
        <section className="bg-[#F5F5F5] rounded-2xl p-6">
          <h2 className="text-[18px] font-semibold text-[#171717] mb-6">API Endpoint Health</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { endpoint: 'POST /api/v1/memories', status: 'operational', avgTime: '145ms', rpm: '2,450' },
              { endpoint: 'GET /api/v1/memories', status: 'operational', avgTime: '85ms', rpm: '8,230' },
              { endpoint: 'PUT /api/v1/memories/:id', status: 'operational', avgTime: '120ms', rpm: '890' },
              { endpoint: 'DELETE /api/v1/memories/:id', status: 'operational', avgTime: '95ms', rpm: '234' },
              { endpoint: 'POST /api/v1/search', status: 'degraded', avgTime: '450ms', rpm: '1,120' },
              { endpoint: 'POST /api/v1/webhooks', status: 'operational', avgTime: '65ms', rpm: '456' },
              { endpoint: 'GET /api/v1/integrations', status: 'operational', avgTime: '55ms', rpm: '120' },
              { endpoint: 'POST /api/v1/bulk', status: 'operational', avgTime: '850ms', rpm: '89' },
            ].map((api) => (
              <div 
                key={api.endpoint}
                className="flex items-center justify-between p-4 bg-white rounded-xl border border-[#E5E5E5]"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${getStatusColor(api.status)}`} />
                  <span className="text-[14px] font-medium text-[#171717] font-mono">{api.endpoint}</span>
                </div>
                <div className="flex items-center gap-6 text-[13px]">
                  <span className="text-[#525252]">{api.rpm} rpm</span>
                  <span className={getLatencyColor(parseInt(api.avgTime))}>{api.avgTime}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
