'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Mail, ArrowRight, Eye, EyeOff } from 'lucide-react'

export default function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [userEmail, setUserEmail] = useState('')
  const router = useRouter()
  const supabase = createClient()

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)
    setError('')

    const fullName = `${firstName} ${lastName}`.trim()

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: `${window.location.origin}/onboarding`,
      },
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    if (data.user) {
      setUserEmail(email)
      setShowConfirmation(true)
      setLoading(false)
    }
  }

  const resendEmail = async () => {
    await supabase.auth.resend({
      type: 'signup',
      email: userEmail,
    })
  }

  if (showConfirmation) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <header className="px-8 py-6">
          <div className="w-8 h-8 bg-[#171717] rounded-md flex items-center justify-center">
            <span className="text-white text-sm font-bold">S</span>
          </div>
        </header>

        <div className="flex-1 flex items-center justify-center px-8">
          <div className="w-full max-w-sm text-center">
            <div className="w-12 h-12 bg-[#171717] rounded-xl flex items-center justify-center mx-auto mb-6">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-semibold text-[#171717] mb-2">Check your email</h1>
            <p className="text-[14px] text-[#737373] mb-1">
              We've sent a confirmation link to
            </p>
            <p className="text-[14px] font-medium text-[#171717] mb-8">{userEmail}</p>

            <div className="space-y-3">
              <button
                onClick={() => router.push('/login')}
                className="w-full h-11 bg-[#171717] text-white rounded-md text-[14px] font-medium hover:bg-[#262626] transition-colors"
              >
                Continue to Log in
              </button>
              
              <button
                onClick={resendEmail}
                className="w-full h-11 border border-[#e5e5e5] text-[#525252] rounded-md text-[14px] font-medium hover:border-[#171717] hover:text-[#171717] transition-colors"
              >
                Resend email
              </button>
            </div>

            <p className="mt-6 text-[13px] text-[#737373]">
              Wrong email?{' '}
              <button 
                onClick={() => setShowConfirmation(false)} 
                className="text-[#171717] font-medium hover:underline"
              >
                Go back
              </button>
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="px-8 py-6">
        <div className="w-8 h-8 bg-[#171717] rounded-md flex items-center justify-center">
          <span className="text-white text-sm font-bold">S</span>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-8">
        <div className="w-full max-w-sm">
          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="block text-[13px] text-[#525252] mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 px-3 border border-[#e5e5e5] rounded-md text-[14px] text-[#171717] focus:outline-none focus:border-[#171717] transition-colors"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[13px] text-[#525252] mb-1.5">
                  First name
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full h-11 px-3 border border-[#e5e5e5] rounded-md text-[14px] text-[#171717] focus:outline-none focus:border-[#171717] transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-[13px] text-[#525252] mb-1.5">
                  Last name
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full h-11 px-3 border border-[#e5e5e5] rounded-md text-[14px] text-[#171717] focus:outline-none focus:border-[#171717] transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[13px] text-[#525252] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 px-3 pr-10 border border-[#e5e5e5] rounded-md text-[14px] text-[#171717] focus:outline-none focus:border-[#171717] transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737373] hover:text-[#171717]"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[13px] text-[#525252] mb-1.5">
                Confirm password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full h-11 px-3 pr-10 border border-[#e5e5e5] rounded-md text-[14px] text-[#171717] focus:outline-none focus:border-[#171717] transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737373] hover:text-[#171717]"
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-[13px] text-red-600">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-[#171717] text-white rounded-md text-[14px] font-medium hover:bg-[#262626] transition-colors disabled:opacity-50 mt-2"
            >
              {loading ? 'Creating account...' : 'Sign up'}
            </button>
          </form>

          <p className="mt-6 text-[13px] text-[#737373] text-center">
            Already a member?{' '}
            <a href="/login" className="text-[#171717] font-medium hover:underline">
              Log in
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
