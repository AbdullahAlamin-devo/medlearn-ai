import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleReset = async (e) => {
    e.preventDefault()

    setLoading(true)
    setMessage('')
    setError('')

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: 'http://localhost:5173/reset-password',
    })

    setLoading(false)

    if (error) {
      setError(error.message)
      return
    }

    setMessage('If an account exists with this email, a password reset link will be sent.')
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-blue-700 text-center mb-2">
          Forgot Password?
        </h1>

        <p className="text-slate-500 text-center mb-8">
          Enter your email address to receive a password reset link.
        </p>

        <form onSubmit={handleReset} className="space-y-5">
          <div>
            <label className="block mb-2 font-medium">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-slate-300 rounded-lg p-3"
              placeholder="Enter your email"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 disabled:opacity-50"
          >
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>

        {error && (
          <p className="mt-4 text-red-600 text-sm">{error}</p>
        )}

        {message && (
          <p className="mt-4 text-green-600 text-sm">{message}</p>
        )}

        <p className="text-center text-slate-600 mt-6">
          Remember your password?{' '}
          <Link to="/login" className="text-blue-700 font-semibold">
            Sign In
          </Link>
        </p>
      </div>
    </main>
  )
}

export default ForgotPassword