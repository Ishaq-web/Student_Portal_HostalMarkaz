import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import PasswordField, { authInputClass } from '../components/auth/PasswordField'
import { APP_ROUTES } from '../constants/navigation'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [studentId, setStudentId] = useState('HM-STU-001')
  const [password, setPassword] = useState('student123')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const successMessage = location.state?.message

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const result = login(studentId, password)
      if (!result.ok) {
        setError(result.error || 'Unable to login')
        return
      }
      if (result.session?.mustChangePassword) {
        navigate(APP_ROUTES.firstLogin, { replace: true })
        return
      }
      navigate(APP_ROUTES.dashboard, { replace: true })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="rounded-[28px] bg-white px-[28px] pt-[28px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.12)]">
      <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#121212]">Student Login</h1>
      <p className="mt-[8px] text-[13px] text-[#667085]">
        Sign in with your Student ID / Registration Number. Accounts are created by Admin during
        admission — no public signup.
      </p>

      {successMessage ? (
        <div className="mt-[16px] rounded-[14px] border border-[#EAF8F0] bg-[#EAF8F0] px-[14px] py-[12px] text-[12px] font-medium text-[#027A48]">
          {successMessage}
        </div>
      ) : null}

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
            autoComplete="username"
          />
        </div>

        <PasswordField
          id="student-login-password"
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error ? <p className="text-[12px] text-[#F04438]">{error}</p> : null}

        <button
          type="submit"
          disabled={submitting}
          className="h-[46px] w-full rounded-full bg-[#00265C] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D] disabled:opacity-60"
        >
          {submitting ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <div className="mt-[16px] flex flex-wrap items-center justify-between gap-2 text-[12px]">
        <Link to={APP_ROUTES.forgotPassword} className="font-semibold text-[#00265C]">
          Forgot Password?
        </Link>
        <span className="text-[#98A2B3]">Demo: HM-STU-001 / student123</span>
      </div>
      <p className="mt-[8px] text-[11px] text-[#98A2B3]">
        First-login demo: HM-STU-004 / Temp@123
      </p>
    </section>
  )
}
