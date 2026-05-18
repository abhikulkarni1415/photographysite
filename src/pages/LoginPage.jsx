import { useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import Seo from '../components/common/Seo'
import { useAuth } from '../context/AuthContext'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const submit = async (event) => {
    event.preventDefault()
    setLoading(true)
    try {
      await login(email, password)
      toast.success('Welcome back')
      navigate('/admin')
    } catch (error) {
      toast.error(error.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="grid min-h-[80vh] place-items-center px-4 py-12">
      <Seo title="Login" description="Admin login page." />
      <form onSubmit={submit} className="glass-card w-full max-w-md space-y-4 p-6">
        <h1 className="font-display text-4xl text-white">Admin Login</h1>
        <input type="email" className="input" placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
        <input type="password" className="input" placeholder="Password" value={password} onChange={(event) => setPassword(event.target.value)} />
        <button disabled={loading} className="btn-primary w-full">{loading ? 'Signing in...' : 'Sign In'}</button>
      </form>
    </section>
  )
}

export default LoginPage
