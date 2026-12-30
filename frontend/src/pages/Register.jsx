
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function Register() {
    const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleRegister = async (e) => {
    e.preventDefault()

    setLoading(true)
    setMessage('')
    setError('')

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
  data: {
    full_name: fullName,
  },
  emailRedirectTo: 'http://localhost:5173/dashboard',
},
    })

    setLoading(false)

    if (error) {
      setError(error.message)
      return
    }

    if (data.session) {
  navigate('/dashboard')
} else {
  setMessage('Registration successful! Please check your email to confirm your account.')
}
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-blue-700 text-center mb-2">
          Create Account
        </h1>

        <p className="text-slate-500 text-center mb-8">
          Join MedLearn AI and improve your medical learning.
        </p>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="block mb-2 font-medium">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full border border-slate-300 rounded-lg p-3"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-slate-300 rounded-lg p-3"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              className="w-full border border-slate-300 rounded-lg p-3"
              placeholder="At least 8 characters"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        {error && (
          <p className="mt-4 text-red-600 text-sm">{error}</p>
        )}

        {message && (
          <p className="mt-4 text-green-600 text-sm">{message}</p>
        )}

        <p className="text-center text-slate-600 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-700 font-semibold">
            Sign In
          </Link>
        </p>
      </div>
    </main>
  )
}

export default Register
