import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import PasswordField from '../components/auth/PasswordField'
import { APP_ROUTES } from '../constants/navigation'
import { useAuth } from '../context/AuthContext'
import { completeFirstLoginPasswordChange } from '../services/authService'

export default function FirstLogin() {
  const { isAuthenticated, mustChangePassword, loading, setSession, logout } = useAuth()
  const navigate = useNavigate()
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F3F4F6] font-syne text-[14px] text-[#667085]">
        Loading...
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to={APP_ROUTES.login} replace />
  }

  if (!mustChangePassword) {
    return <Navigate to={APP_ROUTES.dashboard} replace />
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!newPassword || newPassword.length < 6) {
      nextErrors.newPassword = 'New password must be at least 6 characters'
    }
    if (newPassword !== confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match'
    }
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    setFormError('')
    setSubmitting(true)
    window.setTimeout(() => {
      const result = completeFirstLoginPasswordChange({ newPassword, confirmPassword })
      setSubmitting(false)
      if (!result.ok) {
        if (result.field) setErrors({ [result.field]: result.error })
        else setFormError(result.error || 'Unable to update password')
        return
      }
      setSession(result.session)
      navigate(APP_ROUTES.dashboard, { replace: true })
    }, 280)
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-[#F3F4F6] px-[16px] py-[24px]">
      <section className="w-full max-w-[480px] rounded-[28px] bg-white px-[28px] pt-[28px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.12)]">
        <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#121212]">
          Change Temporary Password
        </h1>
        <p className="mt-[8px] text-[13px] text-[#667085]">
          For security, you must replace the temporary admission password before accessing your
          portal.
        </p>

        <form className="mt-[22px] space-y-[14px]" onSubmit={handleSubmit}>
          <PasswordField
            id="first-login-new"
            label="New Password"
            value={newPassword}
            onChange={(e) => {
              setNewPassword(e.target.value)
              setErrors((prev) => ({ ...prev, newPassword: '' }))
            }}
            error={errors.newPassword}
            autoComplete="new-password"
            placeholder="Enter new password"
          />
          <PasswordField
            id="first-login-confirm"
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

          {formError ? (
            <p className="rounded-[12px] border border-[#F04438] bg-[#FDECEC] px-[12px] py-[10px] text-[12px] font-medium text-[#B42318]">
              {formError}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="h-[46px] w-full rounded-full bg-[#00265C] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] hover:bg-[#001F4D] disabled:opacity-60"
          >
            {submitting ? 'Saving...' : 'Save and Continue'}
          </button>
        </form>

        <button
          type="button"
          onClick={() => {
            logout()
            navigate(APP_ROUTES.login, { replace: true })
          }}
          className="mt-[14px] w-full text-center text-[12px] font-semibold text-[#667085] hover:text-[#00265C]"
        >
          Logout instead
        </button>
      </section>
    </div>
  )
}
