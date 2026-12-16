import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Search, AlertTriangle, CheckCircle, Users, Lock } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { joinByInvite } from '../../lib/pmService'
import { notifyMemberJoined } from '../../lib/notificationService'

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export default function JoinProject() {
  const { token } = useParams()
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const [status, setStatus] = useState('loading') // loading | already | done | error | notfound | full
  const [project, setProject] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    if (loading) return
    if (!user) {
      // Sign up (or in), then come back here
      navigate(`/signup?next=/pm/join/${token}`)
      return
    }
    join()
  }, [user, loading])

  async function join() {
    if (!UUID_RE.test(token || '')) { setStatus('notfound'); return }
    try {
      const r = await joinByInvite(token)
      const open = () => navigate(`/pm/projects/${r.slug || r.id}`)
      setProject(r)
      if (r?.status === 'owner') return open()
      if (r?.status === 'already') { setStatus('already'); setTimeout(open, 1500); return }
      if (r?.status === 'full') { setStatus('full'); return }
      if (r?.status === 'joined') {
        notifyMemberJoined({ projectId: r.id, joinerName: user.email?.split('@')[0] })
        setStatus('done'); setTimeout(open, 1500); return
      }
      setStatus('notfound')
    } catch (err) {
      setErrorMsg(err.message || 'Something went wrong')
      setStatus('error')
    }
  }

  if (status === 'full') {
    return (
      <Screen>
        <div className="text-center">
          <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 flex items-center justify-center mx-auto mb-5">
            <Lock size={24} className="text-yellow-400" />
          </div>
          <h2 className="text-lg font-semibold text-white mb-2">Project is full</h2>
          <p className="text-sm text-white/40 mb-6">
            This project has reached its member limit. Ask the project owner to upgrade to Pro or Team for more members.
          </p>
          <button onClick={() => navigate('/pm/dashboard')} className="bg-white text-black font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-white/90 transition-colors">
            Go to Dashboard
          </button>
        </div>
      </Screen>
    )
  }

  if (status === 'notfound') {
    return (
      <Screen>
        <div className="text-center">
          <div className="w-14 h-14 rounded-2xl bg-white/[0.06] flex items-center justify-center mx-auto mb-5">
            <Search size={24} className="text-white/40" />
          </div>
          <h2 className="text-lg font-semibold text-white mb-2">Project not found</h2>
          <p className="text-sm text-white/40 mb-6">This invite link is invalid or out of date, or the project was deleted. Ask the project owner for a new link.</p>
          <button onClick={() => navigate('/pm/dashboard')} className="bg-white text-black font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-white/90 transition-colors">
            Go to Dashboard
          </button>
        </div>
      </Screen>
    )
  }

  if (status === 'error') {
    return (
      <Screen>
        <div className="text-center">
          <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center mx-auto mb-5">
            <AlertTriangle size={24} className="text-red-400" />
          </div>
          <h2 className="text-lg font-semibold text-white mb-2">Could not join</h2>
          <p className="text-sm text-white/40 mb-6">{errorMsg}</p>
          <button onClick={() => navigate('/pm/dashboard')} className="bg-white text-black font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-white/90 transition-colors">
            Go to Dashboard
          </button>
        </div>
      </Screen>
    )
  }

  if (status === 'already') {
    return (
      <Screen>
        <div className="text-center">
          <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center mx-auto mb-5">
            <CheckCircle size={24} className="text-green-400" />
          </div>
          <h2 className="text-lg font-semibold text-white mb-2">You're already a member</h2>
          <p className="text-sm text-white/40">Taking you to the project…</p>
        </div>
      </Screen>
    )
  }

  if (status === 'done') {
    return (
      <Screen>
        <div className="text-center">
          <div className="w-14 h-14 rounded-2xl bg-white/[0.08] flex items-center justify-center mx-auto mb-5">
            <Users size={24} className="text-white/60" />
          </div>
          <h2 className="text-lg font-semibold text-white mb-2">You joined {project?.name}!</h2>
          <p className="text-sm text-white/40">Taking you to the project…</p>
        </div>
      </Screen>
    )
  }

  return (
    <Screen>
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-white/50">{status === 'joining' ? 'Joining project…' : 'Loading…'}</p>
      </div>
    </Screen>
  )
}

function Screen({ children }) {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      {/* glass follows the PM light/dark theme; a fixed dark card hid the light theme's dark headings */}
      <div className="glass rounded-2xl p-10 max-w-sm w-full">
        {children}
      </div>
    </div>
  )
}
