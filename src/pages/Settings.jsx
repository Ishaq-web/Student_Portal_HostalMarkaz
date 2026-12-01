import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppToast from '../components/common/AppToast'
import ConfirmModal from '../components/common/ConfirmModal'
import { APP_ROUTES } from '../constants/navigation'
import { useAuth } from '../context/AuthContext'
import { changePassword } from '../services/authService'
import { loadSettings, saveSettings } from '../services/studentPortalService'

const inputClass =
  'h-[46px] w-full rounded-full border border-[#D0D5DD] bg-white px-[18px] text-[13px] font-medium text-[#121212] outline-none transition-colors placeholder:text-[#98A2B3] focus:border-[#00265C]'

export default function Settings() {
  const { user, session, logout } = useAuth()
  const navigate = useNavigate()
  const [settings, setSettings] = useState(() => loadSettings(user.id))
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [toast, setToast] = useState(null)
  const [logoutOpen, setLogoutOpen] = useState(false)

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  const saveNotifications = (key, value) => {
    const next = { ...settings, [key]: value }
    setSettings(next)
    saveSettings(user.id, next)
    setToast({ id: Date.now(), message: 'Preferences updated', type: 'success' })
  }

  const handlePasswordSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!passwordForm.currentPassword) nextErrors.currentPassword = 'Current password is required'
    if (!passwordForm.newPassword || passwordForm.newPassword.length < 6) {
      nextErrors.newPassword = 'New password must be at least 6 characters'
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match'
    }
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    const result = changePassword({
      currentPassword: passwordForm.currentPassword,
      newPassword: passwordForm.newPassword,
    })
    if (!result.ok) {
      if (result.field) setErrors({ [result.field]: result.error })
      else setToast({ id: Date.now(), message: result.error || 'Unable to update password', type: 'error' })
      return
    }

    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    setErrors({})
    setToast({
      id: Date.now(),
      message: 'Password updated (demo credential store only — use backend hashing in production)',
      type: 'success',
    })
  }

  return (
    <>
      <div className="mb-[20px]">
        <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
          Settings
        </h1>
        <p className="mt-[10px] text-[13px] text-[#667085]">
          Manage your account information and preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[16px] xl:grid-cols-[1.3fr_1fr]">
        <section className="rounded-[24px] bg-white px-[22px] py-[22px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
          <h2 className="text-[18px] font-semibold text-[#121212]">Account Information</h2>
          <div className="mt-[18px] grid grid-cols-1 gap-[14px] sm:grid-cols-2">
            {[
              ['Full Name', user.fullName],
              ['Student ID', session.studentId],
              ['Email', user.email],
              ['Phone', user.phone],
              ['Hostel', user.hostelName],
              ['Room / Bed', `${user.roomNumber} / ${user.bedNumber}`],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-[12px] text-[#98A2B3]">{label}</p>
                <p className="mt-[8px] text-[14px] font-semibold text-[#121212]">{value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[24px] bg-white px-[22px] py-[22px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
          <h2 className="text-[18px] font-semibold text-[#121212]">Notifications</h2>
          <div className="mt-[16px] space-y-[12px]">
            {[
              ['notifyFees', 'Fee reminders'],
              ['notifyAnnouncements', 'Hostel announcements'],
              ['notifyComplaints', 'Complaint updates'],
            ].map(([key, label]) => (
              <label
                key={key}
                className="flex items-center justify-between gap-3 rounded-[14px] border border-[#E8EAF0] px-[14px] py-[12px]"
              >
                <span className="text-[13px] font-medium text-[#121212]">{label}</span>
                <input
                  type="checkbox"
                  checked={Boolean(settings[key])}
                  onChange={(e) => saveNotifications(key, e.target.checked)}
                  className="h-[16px] w-[16px] accent-[#00265C]"
                />
              </label>
            ))}
          </div>
        </section>
      </div>

      <form
        onSubmit={handlePasswordSubmit}
        className="mt-[16px] rounded-[24px] bg-white px-[22px] py-[22px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]"
      >
        <h2 className="text-[18px] font-semibold text-[#121212]">Change Password</h2>
        <div className="mt-[18px] grid grid-cols-1 gap-[14px] sm:grid-cols-3">
          <div>
            <label className="mb-[8px] block text-[13px] font-semibold text-[#121212]">
              Current Password
            </label>
            <input
              type="password"
              className={inputClass}
              value={passwordForm.currentPassword}
              onChange={(e) =>
                setPasswordForm((prev) => ({ ...prev, currentPassword: e.target.value }))
              }
            />
            {errors.currentPassword ? (
              <p className="mt-[6px] text-[12px] text-[#F04438]">{errors.currentPassword}</p>
            ) : null}
          </div>
          <div>
            <label className="mb-[8px] block text-[13px] font-semibold text-[#121212]">
              New Password
            </label>
            <input
              type="password"
              className={inputClass}
              value={passwordForm.newPassword}
              onChange={(e) =>
                setPasswordForm((prev) => ({ ...prev, newPassword: e.target.value }))
              }
            />
            {errors.newPassword ? (
              <p className="mt-[6px] text-[12px] text-[#F04438]">{errors.newPassword}</p>
            ) : null}
          </div>
          <div>
            <label className="mb-[8px] block text-[13px] font-semibold text-[#121212]">
              Confirm Password
            </label>
            <input
              type="password"
              className={inputClass}
              value={passwordForm.confirmPassword}
              onChange={(e) =>
                setPasswordForm((prev) => ({ ...prev, confirmPassword: e.target.value }))
              }
            />
            {errors.confirmPassword ? (
              <p className="mt-[6px] text-[12px] text-[#F04438]">{errors.confirmPassword}</p>
            ) : null}
          </div>
        </div>
        <button
          type="submit"
          className="mt-[18px] inline-flex h-[42px] items-center rounded-full bg-[#00265C] px-[18px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] hover:bg-[#001F4D]"
        >
          Update Password
        </button>
      </form>

      <div className="mt-[16px]">
        <button
          type="button"
          onClick={() => setLogoutOpen(true)}
          className="inline-flex h-[42px] items-center rounded-full border border-[#F04438] px-[18px] text-[13px] font-semibold text-[#F04438] hover:bg-[#FDECEC]"
        >
          Logout
        </button>
      </div>

      <ConfirmModal
        open={logoutOpen}
        title="Logout?"
        description="You will be signed out of the Student Portal on this device."
        confirmLabel="Logout"
        onCancel={() => setLogoutOpen(false)}
        onConfirm={() => {
          logout()
          navigate(APP_ROUTES.login, { replace: true })
        }}
      />

      <AppToast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}
