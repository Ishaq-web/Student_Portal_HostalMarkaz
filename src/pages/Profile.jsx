import { useEffect, useState } from 'react'
import AppToast from '../components/common/AppToast'
import { useAuth } from '../context/AuthContext'
import { updateStudentProfile } from '../services/authService'
import {
  formatDate,
  getInitials,
  resolveStudentFloor,
} from '../services/studentPortalService'

const inputClass =
  'h-[46px] w-full rounded-full border border-[#D0D5DD] bg-white px-[18px] text-[13px] font-medium text-[#121212] outline-none placeholder:text-[#98A2B3] focus:border-[#00265C] disabled:bg-[#F5F6F8] disabled:text-[#667085]'

function InfoField({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="text-[12px] font-medium text-[#98A2B3]">{label}</p>
      <p className="mt-[8px] break-words text-[14px] font-semibold text-[#121212]">
        {value || '—'}
      </p>
    </div>
  )
}

function Field({ label, error, children }) {
  return (
    <div className="min-w-0">
      <label className="mb-[8px] block text-[13px] font-semibold text-[#121212]">{label}</label>
      {children}
      {error ? <p className="mt-[6px] text-[12px] text-[#F04438]">{error}</p> : null}
    </div>
  )
}

export default function Profile() {
  const { user, session, setSession } = useAuth()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({})
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [toast, setToast] = useState(null)

  const floor = resolveStudentFloor(user)

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  const startEdit = () => {
    setErrors({})
    setForm({
      fullName: user.fullName || '',
      email: user.email || '',
      phone: user.phone || '',
      fatherName: user.fatherName || '',
      guardianName: user.guardianName || '',
      guardianPhone: user.guardianPhone || '',
      emergencyContact: user.emergencyContact || user.guardianPhone || '',
      relationship: user.relationship || '',
      permanentAddress: user.permanentAddress || '',
      city: user.city || '',
      profilePicture: user.profilePicture || '',
    })
    setEditing(true)
  }

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const onPhotoChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, profilePicture: 'Select an image file' }))
      return
    }
    if (file.size > 1.5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, profilePicture: 'Image must be under 1.5MB' }))
      return
    }
    const reader = new FileReader()
    reader.onload = () => update('profilePicture', String(reader.result || ''))
    reader.readAsDataURL(file)
  }

  const save = () => {
    setSubmitting(true)
    try {
      const result = updateStudentProfile(form)
      if (!result.ok) {
        setErrors({ [result.field || 'fullName']: result.error })
        setToast({ id: Date.now(), message: result.error || 'Could not save', type: 'error' })
        return
      }
      setSession(result.session)
      setEditing(false)
      setToast({ id: Date.now(), message: 'Profile updated successfully', type: 'success' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <div className="mb-[20px] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
            My Profile
          </h1>
          <p className="mt-[10px] max-w-[560px] text-[13px] leading-[1.5] text-[#667085]">
            View and update your personal details. Student ID, room, admission date, and fee
            records stay read-only.
          </p>
        </div>
        {!editing ? (
          <button
            type="button"
            onClick={startEdit}
            className="inline-flex h-[42px] shrink-0 items-center justify-center rounded-full bg-[#00265C] px-[18px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] hover:bg-[#001F4D]"
          >
            Edit Profile
          </button>
        ) : null}
      </div>

      <section className="mb-[16px] flex items-center gap-[14px] rounded-[24px] bg-white px-[20px] py-[18px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
        {editing && form.profilePicture ? (
          <img
            src={form.profilePicture}
            alt=""
            className="h-[64px] w-[64px] rounded-full object-cover"
          />
        ) : user.profilePicture ? (
          <img
            src={user.profilePicture}
            alt=""
            className="h-[64px] w-[64px] rounded-full object-cover"
          />
        ) : (
          <span className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#00265C] text-[18px] font-semibold text-white">
            {getInitials(user.fullName)}
          </span>
        )}
        <div>
          <p className="text-[18px] font-semibold text-[#121212]">{user.fullName}</p>
          <p className="mt-[4px] text-[13px] text-[#667085]">
            {session.studentId} · {user.roomNumber || '—'} · {floor}
          </p>
        </div>
      </section>

      {!editing ? (
        <div className="space-y-[14px]">
          <section className="rounded-[24px] bg-white px-[18px] py-[18px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
            <h2 className="mb-[14px] text-[13px] font-semibold text-[#00265C]">
              Profile Information
            </h2>
            <div className="grid grid-cols-1 gap-x-[16px] gap-y-[18px] sm:grid-cols-2">
              <InfoField label="Full Name" value={user.fullName} />
              <InfoField label="Student ID" value={session.studentId} />
              <InfoField label="Email Address" value={user.email} />
              <InfoField label="Phone Number" value={user.phone} />
              <InfoField label="Father / Guardian Name" value={user.fatherName || user.guardianName} />
              <InfoField
                label="Emergency Contact"
                value={user.emergencyContact || user.guardianPhone}
              />
              <InfoField label="Room Number" value={user.roomNumber} />
              <InfoField label="Floor" value={floor} />
              <InfoField label="Admission Date" value={formatDate(user.admissionDate)} />
              <InfoField label="City" value={user.city} />
            </div>
          </section>
        </div>
      ) : (
        <section className="rounded-[24px] bg-white px-[24px] pt-[22px] pb-[24px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)] sm:px-[28px]">
          <h2 className="mb-[16px] text-[15px] font-semibold text-[#121212]">Edit Profile</h2>
          <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
            <Field label="Profile Photo" error={errors.profilePicture}>
              <input
                type="file"
                accept="image/*"
                onChange={onPhotoChange}
                className="block w-full text-[13px] text-[#667085]"
              />
            </Field>
            <Field label="Full Name" error={errors.fullName}>
              <input
                className={inputClass}
                value={form.fullName}
                onChange={(e) => update('fullName', e.target.value)}
              />
            </Field>
            <Field label="Student ID">
              <input className={inputClass} value={session.studentId} disabled />
            </Field>
            <Field label="Email Address" error={errors.email}>
              <input
                className={inputClass}
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
              />
            </Field>
            <Field label="Phone Number" error={errors.phone}>
              <input
                className={inputClass}
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
              />
            </Field>
            <Field label="Father / Guardian Name">
              <input
                className={inputClass}
                value={form.fatherName}
                onChange={(e) => update('fatherName', e.target.value)}
              />
            </Field>
            <Field label="Emergency Contact">
              <input
                className={inputClass}
                value={form.emergencyContact}
                onChange={(e) => update('emergencyContact', e.target.value)}
              />
            </Field>
            <Field label="Guardian Phone">
              <input
                className={inputClass}
                value={form.guardianPhone}
                onChange={(e) => update('guardianPhone', e.target.value)}
              />
            </Field>
            <Field label="City">
              <input
                className={inputClass}
                value={form.city}
                onChange={(e) => update('city', e.target.value)}
              />
            </Field>
            <Field label="Room Number">
              <input className={inputClass} value={user.roomNumber || ''} disabled />
            </Field>
            <Field label="Floor">
              <input className={inputClass} value={floor} disabled />
            </Field>
            <Field label="Admission Date">
              <input
                className={inputClass}
                value={formatDate(user.admissionDate)}
                disabled
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Address">
                <input
                  className={inputClass}
                  value={form.permanentAddress}
                  onChange={(e) => update('permanentAddress', e.target.value)}
                />
              </Field>
            </div>
          </div>

          <div className="mt-[22px] grid grid-cols-1 gap-[12px] sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setEditing(false)}
              disabled={submitting}
              className="rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] hover:bg-[#F5F6F8] disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={save}
              disabled={submitting}
              className="rounded-full bg-[#00265C] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] hover:bg-[#001F4D] disabled:opacity-60"
            >
              {submitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </section>
      )}

      <AppToast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}
