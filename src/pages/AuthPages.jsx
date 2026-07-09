import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

export function AuthPage({ mode = 'login' }) {
  const titles = {
    login: 'Login',
    register: 'Create account',
    forgot: 'Forgot password',
    reset: 'Reset password',
  }

  return (
    <main className="container-page flex min-h-[70vh] items-center justify-center py-10">
      <form className="grid w-full max-w-md gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-950">{titles[mode]}</h1>
        {mode === 'register' && <Input id="name" label="Full name" placeholder="Your name" />}
        <Input id="email" label="Email" placeholder="you@example.com" type="email" />
        {mode !== 'forgot' && <Input id="password" label="Password" placeholder="Minimum 8 characters" type="password" />}
        <Button>{titles[mode]}</Button>
      </form>
    </main>
  )
}
