import { useEffect, useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import AppToast from '../components/common/AppToast'
import SectionList from '../components/common/SectionList'
import StatusBadge from '../components/common/StatusBadge'
import { COMPLAINT_CATEGORIES } from '../data/studentDemo'
import { useAuth } from '../context/AuthContext'
import {
  formatDate,
  loadComplaints,
  saveComplaints,
} from '../services/studentPortalService'

const inputClass =
  'h-[46px] w-full rounded-full border border-[#D0D5DD] bg-white px-[18px] text-[13px] font-medium text-[#121212] outline-none transition-colors placeholder:text-[#98A2B3] focus:border-[#00265C]'

export default function Complaints() {
  const { user } = useAuth()
  const { search = '' } = useOutletContext() || {}
  const [complaints, setComplaints] = useState(() => loadComplaints(user.id))
  const [toast, setToast] = useState(null)
  const [form, setForm] = useState({ category: 'Maintenance', description: '' })
  const [errors, setErrors] = useState({})
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  const ownComplaints = useMemo(
    () => complaints.filter((item) => !item.ownerId || item.ownerId === user.id),
    [complaints, user.id],
  )

  const rows = useMemo(
    () =>
      ownComplaints.map((complaint) => ({
        ...complaint,
        dateLabel: formatDate(complaint.submittedAt),
      })),
    [ownComplaints],
  )

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.category) nextErrors.category = 'Category is required'
    if (!form.description.trim()) nextErrors.description = 'Description is required'
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    const complaint = {
      id: `cmp-${Date.now()}`,
      code: `HM-CMP-${String(ownComplaints.length + 1).padStart(3, '0')}`,
      category: form.category,
      description: form.description.trim(),
      status: 'Pending',
      submittedAt: new Date().toISOString().slice(0, 10),
      adminResponse: '',
      ownerId: user.id,
    }

    const next = [complaint, ...ownComplaints]
    setComplaints(next)
    saveComplaints(user.id, next)
    setForm({ category: 'Maintenance', description: '' })
    setErrors({})
    setToast({ id: Date.now(), message: 'Complaint submitted successfully', type: 'success' })
  }

  return (
    <>
      <div className="mb-[20px]">
        <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
          My Complaints
        </h1>
        <p className="mt-[10px] text-[13px] text-[#667085]">
          Submit and track complaints for your hostel account only.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-[24px] bg-white px-[20px] py-[18px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]"
      >
        <h2 className="text-[15px] font-semibold text-[#121212]">Submit a Complaint</h2>
        <div className="mt-[16px] grid grid-cols-1 gap-[14px] sm:grid-cols-2">
          <div>
            <label className="mb-[8px] block text-[13px] font-semibold text-[#121212]">
              Category
            </label>
            <select
              className={inputClass}
              value={form.category}
              onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
            >
              {COMPLAINT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category ? (
              <p className="mt-[6px] text-[12px] text-[#F04438]">{errors.category}</p>
            ) : null}
          </div>
          <div className="sm:col-span-2">
            <label className="mb-[8px] block text-[13px] font-semibold text-[#121212]">
              Description
            </label>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              className="w-full resize-none rounded-[16px] border border-[#D0D5DD] bg-white px-[16px] py-[14px] text-[13px] leading-[1.5] font-medium text-[#121212] outline-none transition-colors placeholder:text-[#98A2B3] focus:border-[#00265C]"
              placeholder="Describe your issue"
            />
            {errors.description ? (
              <p className="mt-[6px] text-[12px] text-[#F04438]">{errors.description}</p>
            ) : null}
          </div>
        </div>
        <button
          type="submit"
          className="mt-[16px] inline-flex h-[42px] items-center rounded-full bg-[#00265C] px-[18px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] hover:bg-[#001F4D]"
        >
          Submit Complaint
        </button>
      </form>

      <SectionList
        title="Complaint History"
        rows={rows}
        search={search}
        searchKeys={['code', 'category', 'description', 'status']}
        emptyText="No complaints submitted yet"
        minWidth="960px"
        onView={setSelected}
        columns={[
          { key: 'code', label: 'Code', width: '1fr', strong: true, mono: true },
          { key: 'category', label: 'Category', width: '1fr', strong: true },
          { key: 'description', label: 'Description', width: '1.6fr' },
          { key: 'dateLabel', label: 'Date', width: '1fr' },
          { key: 'status', label: 'Status', width: '0.9fr', type: 'status' },
        ]}
      />

      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/45 px-[16px] py-[24px]"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-[520px] rounded-[28px] bg-white px-[28px] pt-[26px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.2)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[22px] font-bold text-[#121212]">Complaint Details</h2>
                <p className="mt-[8px] text-[13px] text-[#667085]">{selected.code}</p>
              </div>
              <StatusBadge status={selected.status} />
            </div>
            <div className="mt-[20px] space-y-[14px] rounded-[20px] border border-[#EEF0F4] px-[18px] py-[18px]">
              <div>
                <p className="text-[12px] text-[#98A2B3]">Category</p>
                <p className="mt-[8px] text-[14px] font-semibold text-[#121212]">{selected.category}</p>
              </div>
              <div>
                <p className="text-[12px] text-[#98A2B3]">Description</p>
                <p className="mt-[8px] text-[14px] font-semibold text-[#121212]">
                  {selected.description}
                </p>
              </div>
              <div>
                <p className="text-[12px] text-[#98A2B3]">Submitted</p>
                <p className="mt-[8px] text-[14px] font-semibold text-[#121212]">
                  {formatDate(selected.submittedAt)}
                </p>
              </div>
              <div>
                <p className="text-[12px] text-[#98A2B3]">Admin Response</p>
                <p className="mt-[8px] text-[14px] font-semibold text-[#121212]">
                  {selected.adminResponse || 'No response yet'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="mt-[22px] w-full rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8]"
            >
              Close
            </button>
          </div>
        </div>
      ) : null}

      <AppToast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}
