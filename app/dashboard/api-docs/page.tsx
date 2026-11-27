'use client'

import { useState } from 'react'
import { 
  ArrowLeft,
  Copy,
  Check,
  Terminal,
  Code2,
  BookOpen,
  Server,
  Database,
  Search,
  ChevronRight,
  ChevronDown,
  Play,
  FileJson,
  Lock
} from 'lucide-react'
import Link from 'next/link'

interface Endpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
  path: string
  description: string
  parameters?: { name: string; type: string; required: boolean; description: string }[]
  response?: object
}

const endpoints: Endpoint[] = [
  {
    method: 'POST',
    path: '/api/v1/memories',
    description: 'Create a new memory entry in your AI memory database',
    parameters: [
      { name: 'content', type: 'string', required: true, description: 'The memory content to store' },
      { name: 'category', type: 'string', required: false, description: 'Category for organization (e.g., "code", "docs")' },
      { name: 'tags', type: 'array', required: false, description: 'Array of tags for filtering' },
      { name: 'metadata', type: 'object', required: false, description: 'Custom metadata object' },
    ],
    response: {
      id: "mem_123456789",
      content: "Your memory content here",
      category: "general",
      tags: ["important", "work"],
      created_at: "2024-03-11T10:30:00Z",
      embedding_status: "processing"
    }
  },
  {
    method: 'GET',
    path: '/api/v1/memories',
    description: 'Retrieve all memories with optional filtering',
    parameters: [
      { name: 'category', type: 'string', required: false, description: 'Filter by category' },
      { name: 'limit', type: 'number', required: false, description: 'Results per page (default: 20)' },
      { name: 'offset', type: 'number', required: false, description: 'Pagination offset' },
    ],
    response: {
      data: [
        { id: "mem_123", content: "Memory 1", category: "code" },
        { id: "mem_124", content: "Memory 2", category: "docs" }
      ],
      total: 150,
      limit: 20,
      offset: 0
    }
  },
  {
    method: 'POST',
    path: '/api/v1/search',
    description: 'Semantic search through your memories using AI embeddings',
    parameters: [
      { name: 'query', type: 'string', required: true, description: 'Natural language search query' },
      { name: 'limit', type: 'number', required: false, description: 'Number of results (default: 10)' },
      { name: 'threshold', type: 'number', required: false, description: 'Similarity threshold (0-1)' },
    ],
    response: {
      results: [
        { id: "mem_123", content: "...", similarity: 0.95 },
        { id: "mem_124", content: "...", similarity: 0.87 }
      ],
      query_embedding: "[0.023, -0.156, ...]"
    }
  },
  {
    method: 'PUT',
    path: '/api/v1/memories/:id',
    description: 'Update an existing memory by ID',
    parameters: [
      { name: 'id', type: 'string', required: true, description: 'Memory ID (URL parameter)' },
      { name: 'content', type: 'string', required: false, description: 'New content' },
      { name: 'category', type: 'string', required: false, description: 'New category' },
    ],
    response: {
      id: "mem_123456789",
      content: "Updated content",
      updated_at: "2024-03-11T11:00:00Z"
    }
  },
  {
    method: 'DELETE',
    path: '/api/v1/memories/:id',
    description: 'Delete a memory permanently',
    parameters: [
      { name: 'id', type: 'string', required: true, description: 'Memory ID to delete' },
    ],
    response: {
      success: true,
      message: "Memory deleted successfully"
    }
  },
  {
    method: 'POST',
    path: '/api/v1/bulk',
    description: 'Batch operations for creating/updating multiple memories',
    parameters: [
      { name: 'operations', type: 'array', required: true, description: 'Array of memory operations' },
    ],
    response: {
      created: 5,
      updated: 3,
      failed: 0
    }
  },
]

const codeExamples = {
  curl: `curl -X POST https://api.statelayer.io/v1/memories \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "content": "Meeting notes: Discussed Q2 roadmap",
    "category": "meetings",
    "tags": ["work", "planning"]
  }'`,
  javascript: `import { StateLayer } from '@statelayer/sdk';

const client = new StateLayer({
  apiKey: 'YOUR_API_KEY'
});

// Create a memory
const memory = await client.memories.create({
  content: "Meeting notes: Discussed Q2 roadmap",
  category: "meetings",
  tags: ["work", "planning"]
});

// Search memories
const results = await client.memories.search({
  query: "Q2 planning meeting",
  limit: 5
});`,
  python: `from statelayer import StateLayer

client = StateLayer(api_key="YOUR_API_KEY")

# Create a memory
memory = client.memories.create(
    content="Meeting notes: Discussed Q2 roadmap",
    category="meetings",
    tags=["work", "planning"]
)

# Semantic search
results = client.memories.search(
    query="Q2 planning meeting",
    limit=5
)

print(f"Found {len(results)} relevant memories")`,
}

export default function ApiDocsPage() {
  const [activeEndpoint, setActiveEndpoint] = useState<string | null>(null)
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [activeLanguage, setActiveLanguage] = useState<'curl' | 'javascript' | 'python'>('javascript')

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text)
    setCopiedCode(type)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const getMethodColor = (method: string) => {
    const colors = {
      GET: 'bg-[#22C55E]',
      POST: 'bg-[#3B82F6]',
      PUT: 'bg-[#F59E0B]',
      DELETE: 'bg-[#EF4444]',
      PATCH: 'bg-[#8B5CF6]'
    }
    return colors[method as keyof typeof colors] || 'bg-[#6B7280]'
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
              <Code2 size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-[28px] font-bold text-[#171717]">API Documentation</h1>
              <p className="text-[16px] text-[#737373] mt-1">Build AI-powered memory applications with StateLayer API</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a 
              href="#endpoints"
              className="flex items-center gap-2 px-4 py-2 text-[14px] font-medium text-[#525252] hover:text-[#171717] transition-colors"
            >
              <Server size={18} />
              Endpoints
            </a>
            <a 
              href="#examples"
              className="flex items-center gap-2 px-4 py-2 bg-[#171717] text-white rounded-lg font-medium hover:bg-[#333] transition-colors"
            >
              <Terminal size={18} />
              Try It
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-8">
        {/* API Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="bg-[#F5F5F5] rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-[#171717] rounded-lg flex items-center justify-center">
                <Database size={20} className="text-white" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#171717]">REST API</h3>
            </div>
            <p className="text-[13px] text-[#737373]">Simple HTTP-based API with JSON responses. Perfect for any programming language.</p>
          </div>

          <div className="bg-[#F5F5F5] rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-[#171717] rounded-lg flex items-center justify-center">
                <Lock size={20} className="text-white" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#171717]">Secure Auth</h3>
            </div>
            <p className="text-[13px] text-[#737373]">API key authentication with request signing. Enterprise-grade security.</p>
          </div>

          <div className="bg-[#F5F5F5] rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-[#171717] rounded-lg flex items-center justify-center">
                <Search size={20} className="text-white" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#171717]">AI Search</h3>
            </div>
            <p className="text-[13px] text-[#737373]">Semantic search using vector embeddings. Find memories by meaning, not just keywords.</p>
          </div>
        </div>

        {/* Base URL & Auth */}
        <section className="mb-10">
          <h2 className="text-[20px] font-bold text-[#171717] mb-4 flex items-center gap-2">
            <Server size={24} />
            Base URL & Authentication
          </h2>
          <div className="bg-[#171717] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <code className="text-[#22C55E] text-[16px] font-mono">https://api.statelayer.io/v1</code>
              <button className="flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-lg text-white text-[13px] hover:bg-white/20 transition-colors">
                <Copy size={14} />
                Copy
              </button>
            </div>
            <p className="text-white/60 text-[14px] mb-4">
              All API requests must include your API key in the Authorization header:
            </p>
            <code className="block bg-black/30 rounded-lg p-4 text-[14px] text-white/80 font-mono">
              Authorization: Bearer sl_your_api_key_here
            </code>
          </div>
        </section>

        {/* Endpoints */}
        <section id="endpoints" className="mb-10">
          <h2 className="text-[20px] font-bold text-[#171717] mb-4 flex items-center gap-2">
            <Terminal size={24} />
            API Endpoints
          </h2>
          <div className="space-y-3">
            {endpoints.map((endpoint) => (
              <div 
                key={endpoint.path}
                className="bg-[#F5F5F5] rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setActiveEndpoint(activeEndpoint === endpoint.path ? null : endpoint.path)}
                  className="w-full flex items-center justify-between p-5 hover:bg-[#EAEAEA] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className={`${getMethodColor(endpoint.method)} text-white text-[12px] font-bold px-2.5 py-1 rounded-md min-w-[60px]`}>
                      {endpoint.method}
                    </span>
                    <code className="text-[15px] font-mono text-[#171717]">{endpoint.path}</code>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[14px] text-[#525252]">{endpoint.description}</span>
                    <ChevronDown 
                      size={20} 
                      className={`text-[#737373] transition-transform ${activeEndpoint === endpoint.path ? 'rotate-180' : ''}`} 
                    />
                  </div>
                </button>
                
                {activeEndpoint === endpoint.path && (
                  <div className="px-5 pb-5 border-t border-[#E5E5E5]">
                    {endpoint.parameters && (
                      <div className="py-4">
                        <h4 className="text-[14px] font-semibold text-[#171717] mb-3">Parameters</h4>
                        <div className="space-y-2">
                          {endpoint.parameters.map((param) => (
                            <div key={param.name} className="flex items-start gap-3 text-[13px]">
                              <code className="text-[#3B82F6] font-mono min-w-[100px]">{param.name}</code>
                              <span className="text-[#737373]">{param.type}</span>
                              {param.required && <span className="text-[#EF4444]">required</span>}
                              <span className="text-[#525252]">— {param.description}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="py-4">
                      <h4 className="text-[14px] font-semibold text-[#171717] mb-3">Example Response</h4>
                      <pre className="bg-[#171717] rounded-xl p-4 overflow-x-auto">
                        <code className="text-[13px] text-[#22C55E] font-mono">
                          {JSON.stringify(endpoint.response, null, 2)}
                        </code>
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Code Examples */}
        <section id="examples" className="mb-10">
          <h2 className="text-[20px] font-bold text-[#171717] mb-4 flex items-center gap-2">
            <BookOpen size={24} />
            Code Examples
          </h2>
          
          <div className="bg-[#171717] rounded-2xl overflow-hidden">
            {/* Language Tabs */}
            <div className="flex border-b border-white/10">
              {(['curl', 'javascript', 'python'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setActiveLanguage(lang)}
                  className={`px-6 py-3 text-[14px] font-medium capitalize transition-colors ${
                    activeLanguage === lang 
                      ? 'text-white border-b-2 border-white' 
                      : 'text-white/50 hover:text-white/80'
                  }`}
                >
                  {lang === 'javascript' ? 'JavaScript SDK' : lang === 'python' ? 'Python SDK' : 'cURL'}
                </button>
              ))}
            </div>
            
            {/* Code Block */}
            <div className="relative p-6">
              <button
                onClick={() => copyToClipboard(codeExamples[activeLanguage], activeLanguage)}
                className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-lg text-white text-[13px] hover:bg-white/20 transition-colors"
              >
                {copiedCode === activeLanguage ? (
                  <>
                    <Check size={14} className="text-[#22C55E]" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    Copy
                  </>
                )}
              </button>
              <pre className="overflow-x-auto">
                <code className="text-[14px] text-[#E5E5E5] font-mono whitespace-pre">
                  {codeExamples[activeLanguage]}
                </code>
              </pre>
            </div>
          </div>
        </section>

        {/* Webhooks Section */}
        <section className="mb-10">
          <h2 className="text-[20px] font-bold text-[#171717] mb-4 flex items-center gap-2">
            <FileJson size={24} />
            Webhook Events
          </h2>
          <div className="bg-[#F5F5F5] rounded-2xl p-6">
            <p className="text-[14px] text-[#525252] mb-4">
              Subscribe to real-time events. StateLayer will POST to your webhook URL when these events occur:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { event: 'memory.created', description: 'New memory stored' },
                { event: 'memory.updated', description: 'Memory modified' },
                { event: 'memory.deleted', description: 'Memory removed' },
                { event: 'memory.search', description: 'Search performed' },
                { event: 'integration.connected', description: 'New integration added' },
                { event: 'bulk.operation', description: 'Bulk operation completed' },
              ].map((webhook) => (
                <div key={webhook.event} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-[#E5E5E5]">
                  <code className="text-[13px] text-[#3B82F6] font-mono">{webhook.event}</code>
                  <span className="text-[13px] text-[#737373]">{webhook.description}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Rate Limits */}
        <section>
          <h2 className="text-[20px] font-bold text-[#171717] mb-4">Rate Limits</h2>
          <div className="bg-[#F5F5F5] rounded-2xl p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded-xl border border-[#E5E5E5]">
                <h4 className="text-[14px] font-semibold text-[#171717] mb-2">Free Tier</h4>
                <p className="text-[24px] font-bold text-[#171717]">100</p>
                <p className="text-[13px] text-[#737373]">requests/minute</p>
              </div>
              <div className="p-4 bg-white rounded-xl border border-[#E5E5E5]">
                <h4 className="text-[14px] font-semibold text-[#171717] mb-2">Pro Tier</h4>
                <p className="text-[24px] font-bold text-[#171717]">1,000</p>
                <p className="text-[13px] text-[#737373]">requests/minute</p>
              </div>
              <div className="p-4 bg-white rounded-xl border border-[#E5E5E5]">
                <h4 className="text-[14px] font-semibold text-[#171717] mb-2">Enterprise</h4>
                <p className="text-[24px] font-bold text-[#171717]">Unlimited</p>
                <p className="text-[13px] text-[#737373]">Custom limits</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
