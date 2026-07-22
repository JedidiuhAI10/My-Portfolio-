import { useEffect, useState } from "react"
import { supabase } from "@/utils/supabase"
import { X, LogOut, Mail, Calendar, User } from "lucide-react"

interface Submission {
  id: number
  created_at: string
  name: string
  email: string
  company: string | null
  project_type: string | null
  budget: string | null
  message: string
}

interface AdminDashboardProps {
  isOpen: boolean
  onClose: () => void
  onLogout: () => void
}

export function AdminDashboard({ isOpen, onClose, onLogout }: AdminDashboardProps) {
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isOpen) return
    setLoading(true)
    supabase
      .from("contact_submissions")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!error && data) setSubmissions(data)
        setLoading(false)
      })
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto bg-black/80 backdrop-blur-sm pt-10 pb-20">
      <div className="relative w-full max-w-4xl border border-[rgba(167,136,115,0.3)] bg-[#171614] shadow-2xl mx-4">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[rgba(245,242,238,0.08)] bg-[#171614] px-6 py-4">
          <div>
            <h2 className="text-xl font-semibold text-[#F5F2EE]">Admin Dashboard</h2>
            <p className="text-xs text-[rgba(245,242,238,0.4)]">Contact form submissions</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onLogout}
              className="flex items-center gap-2 border border-[rgba(245,242,238,0.1)] px-4 py-2 text-xs text-[rgba(245,242,238,0.6)] transition hover:border-red-500/50 hover:text-red-400"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
            <button onClick={onClose} className="text-[rgba(245,242,238,0.5)] transition hover:text-[#A78873]">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {loading ? (
            <p className="text-sm text-[rgba(245,242,238,0.4)]">Loading submissions...</p>
          ) : submissions.length === 0 ? (
            <p className="text-sm text-[rgba(245,242,238,0.4)]">No submissions yet.</p>
          ) : (
            <div className="space-y-4">
              {submissions.map((s) => (
                <div key={s.id} className="border border-[rgba(245,242,238,0.06)] bg-[rgba(245,242,238,0.02)] p-5">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-[rgba(245,242,238,0.4)] mb-3">
                    <span className="flex items-center gap-1.5">
                      <User className="h-3 w-3" /> {s.name}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Mail className="h-3 w-3" /> {s.email}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3 w-3" /> {new Date(s.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm mb-3">
                    {s.company && <p className="text-[rgba(245,242,238,0.5)]">Company: <span className="text-[rgba(245,242,238,0.7)]">{s.company}</span></p>}
                    {s.project_type && <p className="text-[rgba(245,242,238,0.5)]">Project: <span className="text-[rgba(245,242,238,0.7)]">{s.project_type}</span></p>}
                    {s.budget && <p className="text-[rgba(245,242,238,0.5)]">Budget: <span className="text-[rgba(245,242,238,0.7)]">{s.budget}</span></p>}
                  </div>
                  <p className="text-sm text-[rgba(245,242,238,0.7)]">{s.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
