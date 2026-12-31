import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'

function Profile() {
  const { user, profile } = useAuth()

  const [fullName, setFullName] = useState('')
  const [institution, setInstitution] = useState('')
  const [courseOfStudy, setCourseOfStudy] = useState('')
  const [saving, setSaving] = useState(false)
const [message, setMessage] = useState('')
const [error, setError] = useState('')


  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || '')
      setInstitution(profile.institution || '')
      setCourseOfStudy(profile.course_of_study || '')
    }
  }, [profile])

  const handleUpdateProfile = async (e) => {
  e.preventDefault()

  setSaving(true)
  setMessage('')
  setError('')

  const { error } = await supabase
    .from('profiles')
    .update({
      full_name: fullName,
      institution: institution,
      course_of_study: courseOfStudy,
    })
    .eq('id', user.id)

  setSaving(false)

  if (error) {
    setError(error.message)
    return
  }

  setMessage('Profile updated successfully!')
}

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow">
        <h1 className="text-2xl font-bold text-blue-700 mb-6">
          My Profile
        </h1>

        <Link
  to="/dashboard"
  className="inline-block text-blue-700 hover:text-blue-900 font-medium mb-6"
>
  ← Back to Dashboard
</Link>

        <p className="text-slate-600 mb-6">
          Email: {user?.email}
        </p>

        <form onSubmit={handleUpdateProfile} className="space-y-5">
  <div>
    <label className="block font-medium mb-2">
      Full Name
    </label>
    <input
      type="text"
      value={fullName}
      onChange={(e) => setFullName(e.target.value)}
      required
      className="w-full border border-slate-300 rounded-lg p-3"
    />
  </div>

  <div>
    <label className="block font-medium mb-2">
      Institution
    </label>
    <input
      type="text"
      value={institution}
      onChange={(e) => setInstitution(e.target.value)}
      className="w-full border border-slate-300 rounded-lg p-3"
      placeholder="Enter your institution"
    />
  </div>

  <div>
    <label className="block font-medium mb-2">
      Course of Study
    </label>
    <input
      type="text"
      value={courseOfStudy}
      onChange={(e) => setCourseOfStudy(e.target.value)}
      className="w-full border border-slate-300 rounded-lg p-3"
      placeholder="Enter your course of study"
    />
  </div>

  <button
  type="submit"
  disabled={saving}
  className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 disabled:opacity-50"
>
  {saving ? 'Saving...' : 'Save Changes'}
</button>
</form>

{error && (
  <p className="mt-4 text-red-600 text-sm">{error}</p>
)}

{message && (
  <p className="mt-4 text-green-600 text-sm">{message}</p>
)}
      </div>
    </main>
  )
}

export default Profile