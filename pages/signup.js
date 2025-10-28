import { useState } from 'react'
import { useRouter } from 'next/router'
import { supabase } from '../lib/supabaseClient'
import Link from 'next/link'

export default function Signup() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  async function onSignup(e) {
    e.preventDefault()
    setMessage('')
    if (!email || !password) return setMessage('Email and password required')
    setLoading(true)
    // TODO(5): Sign up with email+password and handle confirmations
    const { data, error } = await supabase.auth.signUp({ email, password }) // ANSWER(5a)
    if (error) setMessage(error.message)
    else {
      if (data.session) {
        router.push('/home') // ANSWER(5b)
      } else {
        setMessage('Check your email to confirm, then log in.') // ANSWER(5c)
      }
    }
    setLoading(false)
  }

  return (
    <main>
      <h2>Sign Up</h2>
      <div className="card">
        <form onSubmit={onSignup}>
          <div className="row">
            <input type="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} />
            <input type="password" placeholder="Choose a password" value={password} onChange={e=>setPassword(e.target.value)} />
            <button disabled={loading}>{loading ? 'Creating…' : 'Create account'}</button>
          </div>
          {message && <small>{message}</small>}
        </form>
        <small>Already have an account? <Link href="/login">Login</Link></small>
      </div>
    </main>
  )
}
