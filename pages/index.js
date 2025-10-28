import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function Index() {
  const router = useRouter()
  useEffect(() => {
    // TODO(3): Redirect / to /login
    router.replace('/login') // ANSWER(3)
  }, [router])
  return null
}
