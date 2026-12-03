import { useEffect, useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import SectionList from '../components/common/SectionList'
import StatusBadge from '../components/common/StatusBadge'
import { useAuth } from '../context/AuthContext'
import { ANNOUNCEMENTS_EVENT } from '../services/announcementService'
import { formatDate, loadStudentInbox } from '../services/studentPortalService'

const FEE_REMINDER_EVENT = 'hostel-markaz-fee-reminders-updated'
const STUDENT_NOTIFICATIONS_EVENT = 'hostel-markaz-student-notifications-updated'

export default function Notifications() {
  const { user } = useAuth()
  const { search = '' } = useOutletContext() || {}
  const [selected, setSelected] = useState(null)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const refresh = () => setTick((value) => value + 1)
    window.addEventListener(ANNOUNCEMENTS_EVENT, refresh)
    window.addEventListener(FEE_REMINDER_EVENT, refresh)
    window.addEventListener(STUDENT_NOTIFICATIONS_EVENT, refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener(ANNOUNCEMENTS_EVENT, refresh)
      window.removeEventListener(FEE_REMINDER_EVENT, refresh)
      window.removeEventListener(STUDENT_NOTIFICATIONS_EVENT, refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  const notifications = useMemo(() => loadStudentInbox(user), [user, tick])

  const rows = useMemo(
    () =>
      notifications.map((item, index) => ({
        ...item,
        displayId:
          item.announcementCode || `NTF-${String(index + 1).padStart(3, '0')}`,
        typeLabel: item.type
          ? item.type.charAt(0).toUpperCase() + item.type.slice(1)
          : 'Update',
        dateLabel: formatDate(item.date),
        status: item.read ? 'Read' : 'Unread',
      })),
    [notifications],
  )

  return (
    <>
      <div className="mb-[20px]">
        <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
          Notifications
        </h1>
        <p className="mt-[10px] text-[13px] text-[#667085]">
          Fee reminders, hostel announcements, and complaint updates for your account.
        </p>
      </div>

      <SectionList
        title="Notifications List"
        rows={rows}
        search={search}
        searchKeys={['displayId', 'title', 'message', 'typeLabel', 'status', 'category']}
        emptyText="No notifications found"
        minWidth="980px"
        onView={setSelected}
        columns={[
          { key: 'displayId', label: 'ID', width: '0.9fr', strong: true, mono: true },
          { key: 'title', label: 'Title', width: '1.4fr', strong: true },
          { key: 'typeLabel', label: 'Type', width: '0.9fr' },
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
                <h2 className="text-[22px] font-bold text-[#121212]">
                  {selected.source === 'admin-announcement'
                    ? 'Announcement Details'
                    : 'Notification Details'}
                </h2>
                <p className="mt-[8px] text-[13px] text-[#667085]">{selected.displayId}</p>
              </div>
              <StatusBadge status={selected.status} />
            </div>
            <div className="mt-[20px] space-y-[14px] rounded-[20px] border border-[#EEF0F4] px-[18px] py-[18px]">
              <div>
                <p className="text-[12px] text-[#98A2B3]">Title</p>
                <p className="mt-[8px] text-[14px] font-semibold text-[#121212]">{selected.title}</p>
              </div>
              <div>
                <p className="text-[12px] text-[#98A2B3]">Message</p>
                <p className="mt-[8px] text-[14px] font-semibold text-[#121212]">{selected.message}</p>
              </div>
              {selected.category ? (
                <div>
                  <p className="text-[12px] text-[#98A2B3]">Category</p>
                  <p className="mt-[8px] text-[14px] font-semibold text-[#121212]">
                    {selected.category}
                  </p>
                </div>
              ) : null}
              <div>
                <p className="text-[12px] text-[#98A2B3]">Type</p>
                <p className="mt-[8px] text-[14px] font-semibold text-[#121212]">
                  {selected.typeLabel}
                </p>
              </div>
              <div>
                <p className="text-[12px] text-[#98A2B3]">Date</p>
                <p className="mt-[8px] text-[14px] font-semibold text-[#121212]">
                  {selected.dateLabel}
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
    </>
  )
}
