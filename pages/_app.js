import '../styles/globals.css'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { supabase } from '../lib/supabaseClient'

export default function MyApp({ Component, pageProps }) {
  const router = useRouter()
  const [user, setUser] = useState(null)

  useEffect(() => {
    // TODO(1): Load current user and subscribe to auth changes
    supabase.auth.getUser().then(({ data }) => setUser(data?.user ?? null)) // ANSWER(1a)
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null) // ANSWER(1b)
    })
    return () => sub?.subscription?.unsubscribe?.() // ANSWER(1c)
  }, [])

  async function signOut() {
    // TODO(2): Sign the user out and route to /login
    await supabase.auth.signOut() // ANSWER(2a)
    router.push('/login')         // ANSWER(2b)
  }

  return (
    <div className="container">
      <nav>
        <Link href="/login">Login</Link>
        <Link href="/signup">Sign Up</Link>
        <Link href="/home">Home</Link>
        <span className="right">
          {user ? (
            <>
              <small>{user.email}</small>
              <button onClick={signOut} style={{ marginLeft: '0.5rem' }}>Sign out</button>
            </>
          ) : <small>Not signed in</small>}
        </span>
      </nav>
      <Component {...pageProps} user={user} />
    </div>
  )
}
