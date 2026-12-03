import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AppToast from '../components/common/AppToast'
import CustomSelect from '../components/common/CustomSelect'
import { APP_ROUTES } from '../constants/navigation'
import { CONTACT_REQUEST_CATEGORIES } from '../data/studentDemo'
import { useAuth } from '../context/AuthContext'
import { createContactRequest } from '../services/contactRequestService'

const inputClass =
  'h-[46px] w-full rounded-full border border-[#D0D5DD] bg-white px-[18px] text-[13px] font-medium text-[#121212] outline-none placeholder:text-[#98A2B3] focus:border-[#00265C]'

const textareaClass =
  'w-full resize-none rounded-[16px] border border-[#D0D5DD] px-[16px] py-[14px] text-[13px] outline-none placeholder:text-[#98A2B3] focus:border-[#00265C]'

function Field({ label, error, optional, children }) {
  return (
    <div className="min-w-0">
      <label className="mb-[8px] flex items-center gap-[6px] text-[13px] font-semibold text-[#121212]">
        {label}
        {optional ? <span className="text-[11px] font-medium text-[#98A2B3]">(optional)</span> : null}
      </label>
      {children}
      {error ? <p className="mt-[6px] text-[12px] text-[#F04438]">{error}</p> : null}
    </div>
  )
}

export default function ContactAdmin() {
  const navigate = useNavigate()
  const { user, session } = useAuth()
  const [form, setForm] = useState({
    subject: '',
    category: 'General Inquiry',
    message: '',
    attachmentName: '',
    attachmentData: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const onAttachment = (event) => {
    const file = event.target.files?.[0]
    if (!file) {
      update('attachmentName', '')
      update('attachmentData', '')
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, attachmentName: 'File must be under 2MB' }))
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      update('attachmentName', file.name)
      update('attachmentData', String(reader.result || ''))
    }
    reader.readAsDataURL(file)
  }

  const submit = (event) => {
    event.preventDefault()
    setSubmitting(true)
    try {
      const result = createContactRequest(
        user.id,
        form,
        { studentId: session.studentId, studentName: user.fullName },
      )
      if (!result.ok) {
        setErrors(result.errors || {})
        setToast({ id: Date.now(), message: 'Please fix the highlighted fields', type: 'error' })
        return
      }
      setToast({ id: Date.now(), message: 'Request submitted successfully', type: 'success' })
      setTimeout(() => navigate(APP_ROUTES.requests), 700)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <div className="mb-[20px] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
            Contact Admin
          </h1>
          <p className="mt-[10px] text-[13px] text-[#667085]">
            Send a request or message to your hostel admin.
          </p>
        </div>
        <Link
          to={APP_ROUTES.requests}
          className="inline-flex h-[42px] shrink-0 items-center justify-center rounded-full border border-[#E6EAF0] bg-white px-[18px] text-[13px] font-semibold text-[#344054] hover:border-[#00265C] hover:text-[#00265C]"
        >
          My Requests
        </Link>
      </div>

      <form
        onSubmit={submit}
        className="rounded-[24px] bg-white px-[24px] pt-[22px] pb-[24px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)] sm:px-[28px]"
      >
        <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
          <Field label="Subject" error={errors.subject}>
            <input
              className={inputClass}
              value={form.subject}
              onChange={(e) => update('subject', e.target.value)}
              placeholder="Enter subject"
            />
          </Field>
          <Field label="Request Category" error={errors.category}>
            <CustomSelect
              value={form.category}
              onChange={(value) => update('category', value)}
              options={CONTACT_REQUEST_CATEGORIES}
              size="lg"
              fullWidth
              placeholder="Select category"
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Message / Description" error={errors.message}>
              <textarea
                rows={5}
                className={textareaClass}
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                placeholder="Describe your request..."
              />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Attachment" optional error={errors.attachmentName}>
              <input
                type="file"
                onChange={onAttachment}
                className="block w-full text-[13px] text-[#667085]"
              />
              {form.attachmentName ? (
                <p className="mt-[8px] text-[12px] text-[#667085]">Selected: {form.attachmentName}</p>
              ) : null}
            </Field>
          </div>
        </div>

        <div className="mt-[22px] grid grid-cols-1 gap-[12px] sm:grid-cols-2">
          <button
            type="button"
            onClick={() => navigate(APP_ROUTES.dashboard)}
            disabled={submitting}
            className="rounded-full border border-[#121212] px-[16px] py-[12px] text-[13px] font-semibold disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-[#00265C] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] hover:bg-[#001F4D] disabled:opacity-60"
          >
            {submitting ? 'Submitting...' : 'Submit Request'}
          </button>
        </div>
      </form>

      <AppToast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}
