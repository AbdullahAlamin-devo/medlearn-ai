import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function ResetPassword() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleUpdatePassword = async (e) => {
    e.preventDefault()

    setMessage('')
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    const { error } = await supabase.auth.updateUser({
      password,
    })

    setLoading(false)

    if (error) {
      setError(error.message)
      return
    }

    setMessage('Your password has been updated successfully.')
    setPassword('')
    setConfirmPassword('')
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-blue-700 text-center mb-2">
          Reset Password
        </h1>

        <p className="text-slate-500 text-center mb-8">
          Enter and confirm your new password.
        </p>

        <form onSubmit={handleUpdatePassword} className="space-y-5">
          <div>
            <label className="block mb-2 font-medium">
              New Password
            </label>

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

          <div>
            <label className="block mb-2 font-medium">
              Confirm New Password
            </label>

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={8}
              className="w-full border border-slate-300 rounded-lg p-3"
              placeholder="Enter your new password again"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 disabled:opacity-50"
          >
            {loading ? 'Updating...' : 'Update Password'}
          </button>
        </form>

        {error && (
          <p className="mt-4 text-red-600 text-sm">{error}</p>
        )}

        {message && (
          <p className="mt-4 text-green-600 text-sm">{message}</p>
        )}

        <p className="text-center text-slate-600 mt-6">
          <Link to="/login" className="text-blue-700 font-semibold">
            Back to Sign In
          </Link>
        </p>
      </div>
    </main>
  )
}

export default ResetPassword