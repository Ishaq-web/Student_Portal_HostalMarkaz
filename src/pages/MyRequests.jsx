import { useEffect, useMemo, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import SectionList from '../components/common/SectionList'
import StatusBadge from '../components/common/StatusBadge'
import { APP_ROUTES } from '../constants/navigation'
import { useAuth } from '../context/AuthContext'
import { loadContactRequests } from '../services/contactRequestService'
import { formatDate } from '../services/studentPortalService'
import { CONTACT_REQUESTS_STORAGE_KEY } from '../data/studentDemo'

export default function MyRequests() {
  const { user } = useAuth()
  const { search = '' } = useOutletContext() || {}
  const [tick, setTick] = useState(0)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const refresh = () => setTick((value) => value + 1)
    window.addEventListener(`${CONTACT_REQUESTS_STORAGE_KEY}-updated`, refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener(`${CONTACT_REQUESTS_STORAGE_KEY}-updated`, refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  const requests = useMemo(() => {
    void tick
    return loadContactRequests(user.id).filter(
      (item) => !item.ownerId || item.ownerId === user.id,
    )
  }, [user.id, tick])

  const rows = useMemo(
    () =>
      requests.map((item) => ({
        ...item,
        displayId: item.requestCode || item.id,
        dateLabel: formatDate(item.submittedAt || item.createdAt),
        replyPreview: item.adminReply || '—',
      })),
    [requests],
  )

  return (
    <>
      <div className="mb-[20px] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
            My Requests
          </h1>
          <p className="mt-[10px] text-[13px] text-[#667085]">
            Requests you submitted to admin. You only see your own records.
          </p>
        </div>
        <Link
          to={APP_ROUTES.contactAdmin}
          className="inline-flex h-[42px] shrink-0 items-center justify-center rounded-full bg-[#00265C] px-[18px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] hover:bg-[#001F4D]"
        >
          + New Request
        </Link>
      </div>

      <SectionList
        title="Requests List"
        rows={rows}
        search={search}
        searchKeys={['displayId', 'subject', 'category', 'status', 'replyPreview']}
        emptyText="No requests found"
        minWidth="1080px"
        onView={setSelected}
        columns={[
          { key: 'displayId', label: 'Request ID', width: '0.95fr', strong: true, mono: true },
          { key: 'subject', label: 'Subject', width: '1.3fr', strong: true },
          { key: 'category', label: 'Category', width: '1.1fr' },
          { key: 'dateLabel', label: 'Submitted', width: '0.95fr' },
          { key: 'status', label: 'Status', width: '0.9fr', type: 'status' },
          { key: 'replyPreview', label: 'Admin Reply', width: '1.1fr' },
        ]}
      />

      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/45 px-[16px] py-[24px]"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-[560px] rounded-[28px] bg-white px-[28px] pt-[26px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.2)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[22px] font-bold text-[#121212]">Request Details</h2>
                <p className="mt-[8px] text-[13px] text-[#667085]">{selected.displayId}</p>
              </div>
              <StatusBadge status={selected.status} />
            </div>
            <div className="mt-[20px] space-y-[14px] rounded-[20px] border border-[#EEF0F4] px-[18px] py-[18px]">
              {[
                ['Subject', selected.subject],
                ['Category', selected.category],
                ['Submitted', selected.dateLabel],
                ['Message', selected.message],
                ['Attachment', selected.attachmentName || '—'],
                ['Admin Reply', selected.adminReply || 'No reply yet'],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[12px] text-[#98A2B3]">{label}</p>
                  <p className="mt-[8px] text-[14px] font-semibold whitespace-pre-wrap text-[#121212]">
                    {value}
                  </p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="mt-[22px] w-full rounded-full border border-[#121212] px-[16px] py-[12px] text-[13px] font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}
