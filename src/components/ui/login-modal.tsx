import { useState, useEffect } from "react"
import { X, ArrowLeft, CheckCircle, Eye, EyeOff } from "lucide-react"
import { supabase, supabaseAdmin } from "@/utils/supabase"

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const [showPassword, setShowPassword] = useState(false)
  const [forgotMode, setForgotMode] = useState(false)
  const [recoveryQuestion, setRecoveryQuestion] = useState("")
  const [recoveryAnswer, setRecoveryAnswer] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [forgotEmail, setForgotEmail] = useState("")
  const [forgotError, setForgotError] = useState("")
  const [recoveryLoaded, setRecoveryLoaded] = useState(false)
  const [showDone, setShowDone] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setForgotMode(false)
        setRecoveryQuestion("")
        setRecoveryAnswer("")
        setNewPassword("")
        setConfirmPassword("")
        setForgotEmail("")
        setForgotError("")
        setRecoveryLoaded(false)
        setShowDone(false)
        setError("")
        setPassword("")
        setShowPassword(false)
      }, 300)
    }
  }, [isOpen])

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

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setForgotError("")
    setLoading(true)
    try {
      if (!recoveryLoaded) {
        const { data, error: fetchError } = await supabase
          .from("site_settings")
          .select("recovery_question, admin_email")
          .limit(1)
          .single()
        if (fetchError || !data || !data.recovery_question) {
          setForgotError("No recovery question has been set up. Contact the admin.")
          setLoading(false)
          return
        }
        if (data.admin_email && forgotEmail.trim().toLowerCase() !== data.admin_email.trim().toLowerCase()) {
          setForgotError("No account found with that email.")
          setLoading(false)
          return
        }
        setRecoveryQuestion(data.recovery_question)
        setRecoveryLoaded(true)
        setLoading(false)
        return
      }

      const { data, error: fetchError } = await supabase
        .from("site_settings")
        .select("recovery_answer")
        .limit(1)
        .single()
      if (fetchError) {
        setForgotError("Failed to verify answer.")
        setLoading(false)
        return
      }
      const correctAnswer = data?.recovery_answer || ""
      if (recoveryAnswer.trim().toLowerCase() !== correctAnswer.trim().toLowerCase()) {
        setForgotError("Incorrect answer. Try again.")
        setLoading(false)
        return
      }

      if (!newPassword || newPassword.length < 6) {
        setForgotError("Password must be at least 6 characters.")
        setLoading(false)
        return
      }
      if (newPassword !== confirmPassword) {
        setForgotError("Passwords do not match.")
        setLoading(false)
        return
      }

      const { data: users, error: listError } = await supabaseAdmin.auth.admin.listUsers({
        filters: { email: forgotEmail }
      })
      if (listError || !users?.users?.length) {
        setForgotError("Could not find user. Try again later.")
        setLoading(false)
        return
      }
      const userId = users.users[0].id
      const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(userId, {
        password: newPassword
      })
      if (updateError) {
        setForgotError(updateError.message)
        setLoading(false)
        return
      }

      setRecoveryLoaded(false)
      setRecoveryAnswer("")
      setNewPassword("")
      setConfirmPassword("")
      setForgotEmail("")
      setShowDone(true)
    } catch {
      setForgotError("Something went wrong. Try again.")
    }
    setLoading(false)
  }

  if (forgotMode) {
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

          {showDone ? (
            <>
              <div className="flex items-center gap-2">
                <button onClick={() => { setForgotMode(false); setShowDone(false); setRecoveryLoaded(false); }} className="text-[rgba(245,242,238,0.5)] hover:text-[#A78873] transition">
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <h2 className="text-2xl font-semibold text-[#F5F2EE]">Password Reset</h2>
              </div>
              <div className="mt-8 flex flex-col items-center text-center">
                <CheckCircle className="h-12 w-12 text-green-400 mb-4" />
                <p className="text-sm text-[rgba(245,242,238,0.7)]">
                  Your password has been reset successfully! You can now sign in with your new password.
                </p>
                <button
                  onClick={() => { setForgotMode(false); setShowDone(false); setRecoveryLoaded(false); }}
                  className="mt-6 text-sm text-[#A78873] hover:underline"
                >
                  Back to Sign In
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <button onClick={() => { setForgotMode(false); setRecoveryLoaded(false); setShowDone(false); }} className="text-[rgba(245,242,238,0.5)] hover:text-[#A78873] transition">
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <h2 className="text-2xl font-semibold text-[#F5F2EE]">Reset Password</h2>
              </div>
              <p className="mt-1 text-sm text-[rgba(245,242,238,0.5)]">
                {recoveryLoaded ? "Answer the question and set a new password." : "Enter your email to begin."}
              </p>

              {forgotError && (
                <p className="mt-4 text-sm text-red-400">{forgotError}</p>
              )}

              <form onSubmit={handleForgotSubmit} className="mt-8 space-y-5">
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-[rgba(245,242,238,0.4)]">
                    Registered Email
                  </label>
                  <input
                    type="email"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    disabled={recoveryLoaded}
                    className="w-full border border-[rgba(245,242,238,0.1)] bg-[rgba(245,242,238,0.03)] px-4 py-3 text-sm text-[#F5F2EE] placeholder-[rgba(245,242,238,0.25)] outline-none transition focus:border-[#A78873] disabled:opacity-40"
                  />
                </div>

                {recoveryLoaded && (
                  <>
                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-[rgba(245,242,238,0.4)]">
                        Recovery Question
                      </label>
                      <p className="text-sm text-[#F5F2EE]">{recoveryQuestion}</p>
                    </div>
                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-[rgba(245,242,238,0.4)]">
                        Your Answer
                      </label>
                      <input
                        type="text"
                        value={recoveryAnswer}
                        onChange={(e) => setRecoveryAnswer(e.target.value)}
                        placeholder="Enter your answer"
                        required
                        className="w-full border border-[rgba(245,242,238,0.1)] bg-[rgba(245,242,238,0.03)] px-4 py-3 text-sm text-[#F5F2EE] placeholder-[rgba(245,242,238,0.25)] outline-none transition focus:border-[#A78873]"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-[rgba(245,242,238,0.4)]">
                        New Password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Min 6 characters"
                          required
                          className="w-full border border-[rgba(245,242,238,0.1)] bg-[rgba(245,242,238,0.03)] px-4 py-3 pr-10 text-sm text-[#F5F2EE] placeholder-[rgba(245,242,238,0.25)] outline-none transition focus:border-[#A78873]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[rgba(245,242,238,0.4)] hover:text-[#A78873] transition"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-[rgba(245,242,238,0.4)]">
                        Confirm Password
                      </label>
                      <input
                        type={showPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Repeat new password"
                        required
                        className="w-full border border-[rgba(245,242,238,0.1)] bg-[rgba(245,242,238,0.03)] px-4 py-3 text-sm text-[#F5F2EE] placeholder-[rgba(245,242,238,0.25)] outline-none transition focus:border-[#A78873]"
                      />
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#A78873] px-6 py-3 text-sm font-semibold text-[#171614] transition hover:bg-[#F5F2EE] disabled:opacity-50"
                >
                  {loading ? "Please wait..." : recoveryLoaded ? "Reset Password" : "Continue"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    )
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
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-[rgba(245,242,238,0.1)] bg-[rgba(245,242,238,0.03)] px-4 py-3 pr-10 text-sm text-[#F5F2EE] placeholder-[rgba(245,242,238,0.25)] outline-none transition focus:border-[#A78873]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[rgba(245,242,238,0.4)] hover:text-[#A78873] transition"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#A78873] px-6 py-3 text-sm font-semibold text-[#171614] transition hover:bg-[#F5F2EE] disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            onClick={() => { setForgotMode(true); setForgotEmail(email); setRecoveryLoaded(false); setShowDone(false); }}
            className="text-xs text-[rgba(245,242,238,0.4)] transition hover:text-[#A78873] hover:underline"
          >
            Forgot password?
          </button>
        </div>
      </div>
    </div>
  )
}
