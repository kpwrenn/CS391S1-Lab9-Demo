import { useEffect } from 'react'
import { useRouter } from 'next/router'
import { supabase } from '../lib/supabaseClient'

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    async function ensureAuth() {
      // TODO(6): If no user, redirect to /login
      const { data } = await supabase.auth.getUser() // ANSWER(6a)
      if (!data?.user) router.replace('/login')      // ANSWER(6b)
    }
    ensureAuth()
  }, [router])

  return (
    <main>
      <h2>Home</h2>
      <p>You're logged in. Replace this with your app content.</p>
    </main>
  )
}
