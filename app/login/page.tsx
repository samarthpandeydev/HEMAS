'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Eye, EyeOff } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    if (data.user) {
      router.push('/dashboard')
      router.refresh()
    }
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
          <form onSubmit={handleLogin} className="space-y-5">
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

            {error && (
              <p className="text-[13px] text-red-600">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-[#171717] text-white rounded-md text-[14px] font-medium hover:bg-[#262626] transition-colors disabled:opacity-50 mt-2"
            >
              {loading ? 'Signing in...' : 'Log in'}
            </button>
          </form>

          <p className="mt-6 text-[13px] text-[#737373] text-center">
            Not a member?{' '}
            <a href="/signup" className="text-[#171717] font-medium hover:underline">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
