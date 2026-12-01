import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authInputClass } from '../components/auth/PasswordField'
import { APP_ROUTES } from '../constants/navigation'
import { requestPasswordReset } from '../services/authService'

export default function ForgotPassword() {
  const navigate = useNavigate()
  const [studentId, setStudentId] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!studentId.trim() || !email.trim()) {
      setError('Student ID and email are required')
      return
    }
    setError('')
    setSubmitting(true)
    window.setTimeout(() => {
      const response = requestPasswordReset({ studentId, email })
      setSubmitting(false)
      setResult(response)
      if (response.ok && response.demoToken) {
        navigate(`${APP_ROUTES.resetPassword}?token=${encodeURIComponent(response.demoToken)}`)
      }
    }, 280)
  }

  return (
    <section className="rounded-[28px] bg-white px-[28px] pt-[28px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.12)]">
      <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#121212]">Forgot Password</h1>
      <p className="mt-[8px] text-[13px] text-[#667085]">
        Enter your Student ID and registered email. Production systems must email a secure one-time
        link.
      </p>

      {result?.ok && !result.demoToken ? (
        <div className="mt-[22px] rounded-[16px] border border-[#EAF8F0] bg-[#EAF8F0] px-[16px] py-[14px] text-[13px] text-[#027A48]">
          {result.message}
        </div>
      ) : (
        <form className="mt-[22px] space-y-[14px]" onSubmit={handleSubmit}>
          <div>
            <label className="mb-[8px] block text-[13px] font-semibold text-[#121212]">
              Student ID
            </label>
            <input
              className={authInputClass}
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="HM-STU-001"
            />
          </div>
          <div>
            <label className="mb-[8px] block text-[13px] font-semibold text-[#121212]">
              Registered Email
            </label>
            <input
              type="email"
              className={authInputClass}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@email.com"
            />
          </div>
          {error ? <p className="text-[12px] text-[#F04438]">{error}</p> : null}
          <button
            type="submit"
            disabled={submitting}
            className="h-[46px] w-full rounded-full bg-[#00265C] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] hover:bg-[#001F4D] disabled:opacity-60"
          >
            {submitting ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>
      )}

      <p className="mt-[16px] text-center text-[12px]">
        <Link to={APP_ROUTES.login} className="font-semibold text-[#00265C]">
          Back to Login
        </Link>
      </p>
    </section>
  )
}
