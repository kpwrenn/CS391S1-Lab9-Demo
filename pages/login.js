import { useState } from 'react'
import { useRouter } from 'next/router'
import { supabase } from '../lib/supabaseClient'
import Link from 'next/link'

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  async function onLogin(e) {
    e.preventDefault()
    setMessage('')
    if (!email || !password) return setMessage('Email and password required')
    setLoading(true)
    // TODO(4): Sign in with email+password and go to /home on success
    const { error } = await supabase.auth.signInWithPassword({ email, password }) // ANSWER(4a)
    if (error) setMessage(error.message)
    else router.push('/home') // ANSWER(4b)
    setLoading(false)
  }

  return (
    <main>
      <h2>Login</h2>
      <div className="card">
        <form onSubmit={onLogin}>
          <div className="row">
            <input type="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} />
            <input type="password" placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)} />
            <button disabled={loading}>{loading ? 'Signing in…' : 'Login'}</button>
          </div>
          {message && <small>{message}</small>}
        </form>
        <small>Need an account? <Link href="/signup">Sign up</Link></small>
      </div>
    </main>
  )
}
