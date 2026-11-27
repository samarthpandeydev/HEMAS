'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Check, ChevronRight, ChevronLeft, Briefcase, Users, Target, Layers, ArrowRight } from 'lucide-react'

const TOTAL_STEPS = 5

const companySizes = ["Just me", "2-10", "11-50", "51-200", "201-1,000", "1,000+"]

const purposes = [
  { id: 'personal', label: 'Personal', desc: 'For my own use' },
  { id: 'team', label: 'Team', desc: 'For my team at work' },
  { id: 'company', label: 'Company', desc: 'For the whole company' },
  { id: 'client', label: 'Client', desc: 'For client projects' },
]

const categories = [
  { id: 'development', label: 'Development', icon: Layers },
  { id: 'research', label: 'Research', icon: Target },
  { id: 'product', label: 'Product Management', icon: Briefcase },
  { id: 'design', label: 'Design', icon: Users },
  { id: 'other', label: 'Other', icon: ArrowRight },
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [user, setUser] = useState<any>(null)
  
  // Form data
  const [workspaceName, setWorkspaceName] = useState('')
  const [companySize, setCompanySize] = useState('')
  const [purpose, setPurpose] = useState('')
  const [category, setCategory] = useState('')
  const [context, setContext] = useState('')
  
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }
      setUser(user)
      // Pre-fill workspace name from user metadata if available
      if (user.user_metadata?.workspace_name) {
        setWorkspaceName(user.user_metadata.workspace_name)
      }
    }
    getUser()
  }, [])

  const slug = workspaceName.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-")

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = async () => {
    setLoading(true)
    setError('')

    try {
      // Create workspace in database
      const { data: workspace, error: workspaceError } = await supabase
        .from('workspaces')
        .insert({
          name: workspaceName,
          slug: slug,
          owner_id: user.id,
          company_size: companySize,
          purpose: purpose,
          category: category,
          context: context,
        })
        .select()
        .single()

      if (workspaceError) throw workspaceError

      // Update profile
      const { error: profileError } = await supabase
        .from('profiles')
        .update({
          workspace_id: workspace.id,
          onboarding_completed: true,
          full_name: user.user_metadata?.full_name || user.email?.split('@')[0],
        })
        .eq('id', user.id)

      if (profileError) throw profileError

      // Update auth user metadata
      await supabase.auth.updateUser({
        data: { 
          onboarded: true,
          workspace_id: workspace.id,
        }
      })

      router.push('/dashboard')
      router.refresh()
    } catch (err: any) {
      setError(err.message || 'Something went wrong')
      setLoading(false)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-[13px] font-medium text-[#171717] mb-1.5">
                Workspace name
              </label>
              <input
                type="text"
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                className="w-full h-10 px-3 border border-[#e5e5e5] rounded-md text-[13px] text-[#171717] focus:outline-none focus:border-[#171717] transition-colors"
                placeholder="Acme Inc."
                required
              />
              <p className="mt-1 text-[12px] text-[#737373]">
                Your workspace URL: statelayer.io/w/{slug || 'your-workspace'}
              </p>
            </div>

            <div>
              <label className="block text-[13px] font-medium text-[#171717] mb-2">
                Company size
              </label>
              <div className="grid grid-cols-3 gap-2">
                {companySizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setCompanySize(size)}
                    className={`px-3 py-2 text-[13px] border rounded-md transition-all ${
                      companySize === size
                        ? "border-[#171717] bg-[#171717] text-white"
                        : "border-[#e5e5e5] text-[#525252] hover:border-[#171717]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-4">
            <label className="block text-[13px] font-medium text-[#171717] mb-2">
              What are you using StateLayer for?
            </label>
            <div className="space-y-2">
              {purposes.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPurpose(p.id)}
                  className={`w-full p-4 border rounded-lg text-left transition-all ${
                    purpose === p.id
                      ? "border-[#171717] bg-[#fafafa]"
                      : "border-[#e5e5e5] hover:border-[#171717]"
                  }`}
                >
                  <p className="font-medium text-[#171717]">{p.label}</p>
                  <p className="text-[13px] text-[#737373]">{p.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <label className="block text-[13px] font-medium text-[#171717] mb-2">
              What category best describes your work?
            </label>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCategory(c.id)}
                  className={`p-4 border rounded-lg text-left transition-all ${
                    category === c.id
                      ? "border-[#171717] bg-[#fafafa]"
                      : "border-[#e5e5e5] hover:border-[#171717]"
                  }`}
                >
                  <c.icon size={20} className="mb-2 text-[#171717]" />
                  <p className="font-medium text-[13px] text-[#171717]">{c.label}</p>
                </button>
              ))}
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-[13px] font-medium text-[#171717] mb-1.5">
                Tell us about your context (optional)
              </label>
              <textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                className="w-full h-32 px-3 py-2 border border-[#e5e5e5] rounded-md text-[13px] text-[#171717] focus:outline-none focus:border-[#171717] transition-colors resize-none"
                placeholder="What kind of memories or knowledge do you plan to store? What integrations are you interested in?"
              />
            </div>
          </div>
        )

      case 5:
        return (
          <div className="text-center">
            <div className="w-16 h-16 bg-[#171717] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Check size={32} className="text-white" />
            </div>
            <h2 className="text-xl font-semibold text-[#171717] mb-2">You're all set!</h2>
            <p className="text-[15px] text-[#737373] mb-6">
              Welcome to StateLayer, {user?.user_metadata?.full_name?.split(' ')[0] || 'there'}!
            </p>
            <div className="bg-[#fafafa] rounded-lg p-4 text-left space-y-2 text-[13px]">
              <p><span className="text-[#737373]">Workspace:</span> <span className="text-[#171717] font-medium">{workspaceName}</span></p>
              <p><span className="text-[#737373]">Size:</span> <span className="text-[#171717] font-medium">{companySize}</span></p>
              <p><span className="text-[#737373]">Purpose:</span> <span className="text-[#171717] font-medium">{purposes.find(p => p.id === purpose)?.label}</span></p>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1: return workspaceName.trim() && companySize
      case 2: return purpose
      case 3: return category
      case 4: return true
      case 5: return true
      default: return false
    }
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="px-8 py-4 border-b border-[#e5e5e5]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#171717] rounded-md flex items-center justify-center">
            <span className="text-white text-xs font-bold">S</span>
          </div>
          <span className="text-[#171717] font-semibold text-[15px]">StateLayer</span>
        </div>
      </div>

      {/* Progress */}
      <div className="px-8 py-4 border-b border-[#e5e5e5]">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between text-[12px] text-[#737373] mb-2">
            <span>Step {currentStep} of {TOTAL_STEPS}</span>
            <span>{Math.round((currentStep / TOTAL_STEPS) * 100)}% complete</span>
          </div>
          <div className="h-1 bg-[#e5e5e5] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#171717] transition-all duration-300"
              style={{ width: `${(currentStep / TOTAL_STEPS) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-8 py-8">
        <div className="w-full max-w-md">
          {currentStep < 5 && (
            <div className="mb-8">
              <h1 className="text-2xl font-semibold text-[#171717] mb-2">
                {currentStep === 1 && "Create your workspace"}
                {currentStep === 2 && "How will you use StateLayer?"}
                {currentStep === 3 && "What's your focus area?"}
                {currentStep === 4 && "Help us understand you better"}
              </h1>
              <p className="text-[15px] text-[#737373]">
                {currentStep === 1 && "Set up your team's workspace"}
                {currentStep === 2 && "This helps us tailor your experience"}
                {currentStep === 3 && "We'll customize templates for you"}
                {currentStep === 4 && "The more we know, the better we can help"}
              </p>
            </div>
          )}

          {renderStep()}

          {error && (
            <p className="mt-4 text-[13px] text-red-600">{error}</p>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="px-8 py-4 border-t border-[#e5e5e5]">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <button
            onClick={handlePrev}
            disabled={currentStep === 1}
            className="flex items-center gap-1 text-[13px] text-[#737373] hover:text-[#171717] transition-colors disabled:opacity-30"
          >
            <ChevronLeft size={16} /> Back
          </button>

          {currentStep < TOTAL_STEPS ? (
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className="flex items-center gap-1 px-4 py-2 bg-[#171717] text-white rounded-md text-[13px] font-medium hover:bg-[#262626] transition-colors disabled:opacity-50"
            >
              Continue <ChevronRight size={16} />
            </button>
          ) : (
            <button
              onClick={handleComplete}
              disabled={loading}
              className="flex items-center gap-1 px-4 py-2 bg-[#171717] text-white rounded-md text-[13px] font-medium hover:bg-[#262626] transition-colors disabled:opacity-50"
            >
              {loading ? 'Setting up...' : 'Get Started'} <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
