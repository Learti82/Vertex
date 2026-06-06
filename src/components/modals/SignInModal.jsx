import { useState } from 'react'
import ModalShell from './ModalShell'
import { useUI } from '../../context/UIContext'
import { Hexagon, Github, Globe } from '../Icons'

export default function SignInModal() {
  const { closeModal, toast } = useUI()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submit = (e) => {
    e.preventDefault()
    closeModal()
    toast('Welcome back to Vertex 👋', 'success')
  }

  const inputCls =
    'w-full rounded-lg border bg-surface2 px-4 py-3 text-sm text-text outline-none transition-colors placeholder:text-muted focus:border-accent'

  return (
    <ModalShell onClose={closeModal}>
      <div className="mb-6 flex flex-col items-center text-center">
        <Hexagon size={36} />
        <h3 className="mt-3 font-heading text-2xl">Welcome back</h3>
        <p className="mt-1 text-sm text-muted">Sign in to your Vertex workspace</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => {
            closeModal()
            toast('Redirecting to Google…')
          }}
          className="btn-ghost !py-2.5 text-sm"
        >
          <Globe size={16} /> Google
        </button>
        <button
          onClick={() => {
            closeModal()
            toast('Redirecting to GitHub…')
          }}
          className="btn-ghost !py-2.5 text-sm"
        >
          <Github size={16} /> GitHub
        </button>
      </div>

      <div className="my-5 flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={submit} className="flex flex-col gap-3">
        <input
          type="email"
          required
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputCls}
        />
        <input
          type="password"
          required
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputCls}
        />
        <button type="submit" className="btn-primary mt-1 w-full">
          Sign in
        </button>
      </form>

      <p className="mt-5 text-center text-xs text-muted">
        New to Vertex?{' '}
        <button
          onClick={() => {
            closeModal()
            toast('Starting your free trial…', 'success')
          }}
          className="text-accent-light hover:underline"
        >
          Create an account
        </button>
      </p>
    </ModalShell>
  )
}
