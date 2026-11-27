'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  User, 
  Mail, 
  Building2, 
  Briefcase,
  Save,
  Loader2,
  CheckCircle2,
  Database,
  Key,
  Webhook,
  Shield
} from 'lucide-react'
import Link from 'next/link'

export default function SettingsPage() {
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null)
  
  // Form states
  const [fullName, setFullName] = useState('')
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [bio, setBio] = useState('')
  const [apiKey, setApiKey] = useState('')
  const [webhookUrl, setWebhookUrl] = useState('')
  
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const fetchData = async () => {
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
      
      if (profileData) {
        setProfile(profileData)
        setFullName(profileData.full_name || '')
        setCompany(profileData.company || '')
        setRole(profileData.role || '')
        setBio(profileData.bio || '')
      }

      // Fetch workspace/onboarding data
      const { data: workspaceData } = await supabase
        .from('workspaces')
        .select('*')
        .eq('owner_id', authUser.id)
        .single()

      if (workspaceData) {
        setApiKey(workspaceData.api_key || '')
        setWebhookUrl(workspaceData.webhook_url || '')
      }

      setLoading(false)
    }

    fetchData()
  }, [])

  const handleSaveProfile = async () => {
    setSaving(true)
    setMessage(null)

    const { error } = await supabase
      .from('profiles')
      .upsert({
        id: user.id,
        full_name: fullName,
        company: company,
        role: role,
        bio: bio,
        updated_at: new Date().toISOString()
      })

    if (error) {
      setMessage({ type: 'error', text: error.message })
    } else {
      setMessage({ type: 'success', text: 'Profile updated successfully!' })
    }

    setSaving(false)
  }

  const handleSaveApiSettings = async () => {
    setSaving(true)
    setMessage(null)

    const { error } = await supabase
      .from('workspaces')
      .upsert({
        owner_id: user.id,
        api_key: apiKey,
        webhook_url: webhookUrl,
        updated_at: new Date().toISOString()
      })

    if (error) {
      setMessage({ type: 'error', text: error.message })
    } else {
      setMessage({ type: 'success', text: 'API settings saved!' })
    }

    setSaving(false)
  }

  const generateApiKey = () => {
    const key = 'sl_' + Array.from(crypto.getRandomValues(new Uint8Array(32)))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('')
    setApiKey(key)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Loader2 className="animate-spin h-8 w-8 text-[#171717]" />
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
        <h1 className="text-[28px] font-bold text-[#171717]">Settings</h1>
        <p className="text-[16px] text-[#737373] mt-1">Manage your profile, API keys, and service preferences</p>
      </div>

      <div className="max-w-4xl mx-auto px-8 py-8 space-y-8">
        {/* Success/Error Message */}
        {message && (
          <div className={`p-4 rounded-xl flex items-center gap-3 ${
            message.type === 'success' ? 'bg-[#F0FDF4] text-[#16A34A]' : 'bg-[#FEF2F2] text-[#DC2626]'
          }`}>
            <CheckCircle2 size={20} />
            <span className="text-[14px] font-medium">{message.text}</span>
          </div>
        )}

        {/* Profile Section */}
        <section className="bg-[#F5F5F5] rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#171717] rounded-xl flex items-center justify-center">
              <User size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-[18px] font-semibold text-[#171717]">Profile Information</h2>
              <p className="text-[13px] text-[#737373]">Update your personal details</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[13px] font-medium text-[#525252]">Full Name</label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3A3A3]" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full h-11 bg-white border border-[#E5E5E5] rounded-lg pl-10 pr-4 text-[14px] text-[#171717] focus:outline-none focus:border-[#171717] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[13px] font-medium text-[#525252]">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3A3A3]" />
                <input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="w-full h-11 bg-[#F0F0F0] border border-[#E5E5E5] rounded-lg pl-10 pr-4 text-[14px] text-[#737373] cursor-not-allowed"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[13px] font-medium text-[#525252]">Company</label>
              <div className="relative">
                <Building2 size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3A3A3]" />
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Acme Inc."
                  className="w-full h-11 bg-white border border-[#E5E5E5] rounded-lg pl-10 pr-4 text-[14px] text-[#171717] focus:outline-none focus:border-[#171717] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[13px] font-medium text-[#525252]">Role</label>
              <div className="relative">
                <Briefcase size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3A3A3]" />
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Developer"
                  className="w-full h-11 bg-white border border-[#E5E5E5] rounded-lg pl-10 pr-4 text-[14px] text-[#171717] focus:outline-none focus:border-[#171717] transition-colors"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <label className="text-[13px] font-medium text-[#525252]">Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell us about yourself..."
              rows={3}
              className="w-full bg-white border border-[#E5E5E5] rounded-lg p-4 text-[14px] text-[#171717] focus:outline-none focus:border-[#171717] transition-colors resize-none"
            />
          </div>

          <button
            onClick={handleSaveProfile}
            disabled={saving}
            className="mt-6 flex items-center gap-2 px-6 py-3 bg-[#171717] text-white rounded-lg font-medium hover:bg-[#333] transition-colors disabled:opacity-50"
          >
            {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            <span>Save Profile</span>
          </button>
        </section>

        {/* API & Service Settings */}
        <section className="bg-[#F5F5F5] rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#171717] rounded-xl flex items-center justify-center">
              <Database size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-[18px] font-semibold text-[#171717]">API & Service Settings</h2>
              <p className="text-[13px] text-[#737373]">Configure your AI Memory Service integration</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* API Key */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[13px] font-medium text-[#525252] flex items-center gap-2">
                  <Key size={14} />
                  API Key
                </label>
                <button
                  onClick={generateApiKey}
                  className="text-[12px] text-[#171717] font-medium hover:underline"
                >
                  Generate New Key
                </button>
              </div>
              <div className="relative">
                <input
                  type="text"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="sl_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                  className="w-full h-11 bg-white border border-[#E5E5E5] rounded-lg px-4 pr-32 text-[14px] text-[#171717] font-mono focus:outline-none focus:border-[#171717] transition-colors"
                />
                <button
                  onClick={() => navigator.clipboard.writeText(apiKey)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5 text-[12px] font-medium text-[#525252] hover:text-[#171717] transition-colors"
                >
                  Copy
                </button>
              </div>
              <p className="text-[12px] text-[#A3A3A3]">Use this key to authenticate API requests to your memory service</p>
            </div>

            {/* Webhook URL */}
            <div className="space-y-2">
              <label className="text-[13px] font-medium text-[#525252] flex items-center gap-2">
                <Webhook size={14} />
                Webhook URL
              </label>
              <input
                type="text"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                placeholder="https://your-app.com/webhooks/state-layer"
                className="w-full h-11 bg-white border border-[#E5E5E5] rounded-lg px-4 text-[14px] text-[#171717] focus:outline-none focus:border-[#171717] transition-colors"
              />
              <p className="text-[12px] text-[#A3A3A3]">Receive real-time updates when memories are created or updated</p>
            </div>

            <button
              onClick={handleSaveApiSettings}
              disabled={saving}
              className="flex items-center gap-2 px-6 py-3 bg-[#171717] text-white rounded-lg font-medium hover:bg-[#333] transition-colors disabled:opacity-50"
            >
              {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              <span>Save API Settings</span>
            </button>
          </div>
        </section>

        {/* Security Section */}
        <section className="bg-[#F5F5F5] rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#171717] rounded-xl flex items-center justify-center">
              <Shield size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-[18px] font-semibold text-[#171717]">Security</h2>
              <p className="text-[13px] text-[#737373]">Manage your account security</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-[#E5E5E5]">
              <div>
                <p className="text-[14px] font-medium text-[#171717]">Change Password</p>
                <p className="text-[12px] text-[#737373]">Update your account password</p>
              </div>
              <button className="px-4 py-2 text-[13px] font-medium text-[#171717] border border-[#E5E5E5] rounded-lg hover:bg-[#F5F5F5] transition-colors">
                Change
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-[#E5E5E5]">
              <div>
                <p className="text-[14px] font-medium text-[#171717]">Two-Factor Authentication</p>
                <p className="text-[12px] text-[#737373]">Add an extra layer of security</p>
              </div>
              <button className="px-4 py-2 text-[13px] font-medium text-[#171717] border border-[#E5E5E5] rounded-lg hover:bg-[#F5F5F5] transition-colors">
                Enable
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
