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
  }, [])

  async function signOut() {
    // TODO(2): Sign the user out and route to /login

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
