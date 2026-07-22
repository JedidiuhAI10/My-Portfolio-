import { useState } from "react"
import { X } from "lucide-react"
import { supabase } from "@/utils/supabase"

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)

    if (error) {
      setError(error.message)
    } else {
      onClose()
    }
  }

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md border border-[rgba(167,136,115,0.3)] bg-[#171614] p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-[rgba(245,242,238,0.5)] transition hover:text-[#A78873]"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="text-2xl font-semibold text-[#F5F2EE]">Sign In</h2>
        <p className="mt-1 text-sm text-[rgba(245,242,238,0.5)]">
          Access your admin dashboard
        </p>

        {error && (
          <p className="mt-4 text-sm text-red-400">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-[rgba(245,242,238,0.4)]">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full border border-[rgba(245,242,238,0.1)] bg-[rgba(245,242,238,0.03)] px-4 py-3 text-sm text-[#F5F2EE] placeholder-[rgba(245,242,238,0.25)] outline-none transition focus:border-[#A78873]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-[rgba(245,242,238,0.4)]">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full border border-[rgba(245,242,238,0.1)] bg-[rgba(245,242,238,0.03)] px-4 py-3 text-sm text-[#F5F2EE] placeholder-[rgba(245,242,238,0.25)] outline-none transition focus:border-[#A78873]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#A78873] px-6 py-3 text-sm font-semibold text-[#171614] transition hover:bg-[#F5F2EE] disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  )
}
