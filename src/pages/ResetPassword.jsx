import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import PasswordField from '../components/auth/PasswordField'
import { APP_ROUTES } from '../constants/navigation'
import { resetPasswordWithToken } from '../services/authService'

export default function ResetPassword() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const token = useMemo(() => params.get('token') || '', [params])
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!password || password.length < 6) nextErrors.password = 'Password must be at least 6 characters'
    if (password !== confirmPassword) nextErrors.confirmPassword = 'Passwords do not match'
    if (!token) nextErrors.token = 'Reset token is missing'
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    setSubmitting(true)
    window.setTimeout(() => {
      const result = resetPasswordWithToken({ token, password })
      setSubmitting(false)
      if (!result.ok) {
        setFormError(result.error || 'Unable to reset password')
        return
      }
      navigate(APP_ROUTES.login, {
        replace: true,
        state: { message: 'Password updated. Please sign in with your new password.' },
      })
    }, 280)
  }

  return (
    <section className="rounded-[28px] bg-white px-[28px] pt-[28px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.12)]">
      <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#121212]">Reset Password</h1>
      <p className="mt-[8px] text-[13px] text-[#667085]">
        Choose a new password for your student account.
      </p>

      <form className="mt-[22px] space-y-[14px]" onSubmit={handleSubmit}>
        <PasswordField
          id="stu-reset-password"
          label="New Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            setErrors((prev) => ({ ...prev, password: '' }))
          }}
          error={errors.password}
          autoComplete="new-password"
          placeholder="Enter new password"
        />
        <PasswordField
          id="stu-reset-confirm"
          label="Confirm Password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value)
            setErrors((prev) => ({ ...prev, confirmPassword: '' }))
          }}
          error={errors.confirmPassword}
          autoComplete="new-password"
          placeholder="Confirm new password"
        />

        {errors.token || formError ? (
          <p className="rounded-[12px] border border-[#F04438] bg-[#FDECEC] px-[12px] py-[10px] text-[12px] font-medium text-[#B42318]">
            {errors.token || formError}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="h-[46px] w-full rounded-full bg-[#00265C] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] hover:bg-[#001F4D] disabled:opacity-60"
        >
          {submitting ? 'Updating...' : 'Update Password'}
        </button>
      </form>

      <p className="mt-[16px] text-center text-[12px]">
        <Link to={APP_ROUTES.login} className="font-semibold text-[#00265C]">
          Back to Login
        </Link>
      </p>
    </section>
  )
}
