# Next.js + Supabase — Basic Email/Password Auth (Classroom TODOs + Answers)

Minimal starter with **Sign Up**, **Login**, and protected **/home**.  
Code contains `// TODO(#)` comments — but the answers are already filled in so you can run fast.

## 1) Setup

1. Supabase → Project Settings → **API** → copy:
   - Project URL
   - anon public key
2. Create env file:
   ```bash
   cp .env.local.example .env.local
   # set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
   ```
3. (Optional) Turn off email confirmations for instant sign-in after signup:
   Auth → Providers → Email → disable confirmations.
4. Install & run:
   ```bash
   npm i
   npm run dev
   # open http://localhost:3003
   ```

## 2) Flow
- `/signup` → create account. If confirmations OFF, redirects to `/home` immediately; otherwise asks to confirm then login.
- `/login` → sign in → redirects to `/home`.
- `/home` → protected; redirects to `/login` if unauthenticated.
- Top-right shows current user + **Sign out** button.

## 3) Answer Key (maps to TODO numbers in code)

**TODO(0) — create Supabase client**
```js
export const supabase = createClient(supabaseUrl, supabaseKey)
```

**TODO(1) — load user + subscribe**
```js
supabase.auth.getUser().then(({ data }) => setUser(data?.user ?? null))
const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
  setUser(session?.user ?? null)
})
return () => sub?.subscription?.unsubscribe?.()
```

**TODO(2) — sign out + redirect**
```js
await supabase.auth.signOut()
router.push('/login')
```

**TODO(3) — redirect / → /login**
```js
router.replace('/login')
```

**TODO(4) — sign in + go /home**
```js
const { error } = await supabase.auth.signInWithPassword({ email, password })
if (error) setMessage(error.message)
else router.push('/home')
```

**TODO(5) — sign up (handle confirmations)**
```js
const { data, error } = await supabase.auth.signUp({ email, password })
if (error) setMessage(error.message)
else {
  if (data.session) {
    router.push('/home')
  } else {
    setMessage('Check your email to confirm, then log in.')
  }
}
```

**TODO(6) — protect /home**
```js
const { data } = await supabase.auth.getUser()
if (!data?.user) router.replace('/login')
```

## 4) Notes
- Works great for classroom demos: students type the TODO lines while you reveal the answers.
- For production, consider SSR/middleware for auth, error boundaries, and rate limiting.
