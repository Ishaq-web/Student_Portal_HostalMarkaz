import { useEffect, useMemo, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import MetricCard from '../components/common/MetricCard'
import SectionList from '../components/common/SectionList'
import StatusBadge from '../components/common/StatusBadge'
import { APP_ROUTES } from '../constants/navigation'
import { useAuth } from '../context/AuthContext'
import { ANNOUNCEMENTS_EVENT, getAnnouncementsForStudent } from '../services/announcementService'
import { loadContactRequests } from '../services/contactRequestService'
import {
  formatCurrency,
  formatDate,
  getInitials,
  getPaymentsForStudent,
  resolveStudentFloor,
} from '../services/studentPortalService'
import { CONTACT_REQUESTS_STORAGE_KEY } from '../data/studentDemo'

export default function Dashboard() {
  const { user, session } = useAuth()
  const { search = '' } = useOutletContext() || {}
  const query = search.trim().toLowerCase()
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const refresh = () => setTick((value) => value + 1)
    window.addEventListener(ANNOUNCEMENTS_EVENT, refresh)
    window.addEventListener(`${CONTACT_REQUESTS_STORAGE_KEY}-updated`, refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener(ANNOUNCEMENTS_EVENT, refresh)
      window.removeEventListener(`${CONTACT_REQUESTS_STORAGE_KEY}-updated`, refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  const floor = resolveStudentFloor(user)
  const payments = useMemo(() => getPaymentsForStudent(user.id), [user.id])
  const announcements = useMemo(() => getAnnouncementsForStudent(user), [user, tick])
  const requests = useMemo(() => {
    void tick
    return loadContactRequests(user.id).filter((item) => !item.ownerId || item.ownerId === user.id)
  }, [user.id, tick])

  const filteredAnnouncements = announcements.filter(
    (item) =>
      !query ||
      item.title?.toLowerCase().includes(query) ||
      item.message?.toLowerCase().includes(query),
  )

  const paymentRows = useMemo(
    () =>
      payments.slice(0, 5).map((payment) => ({
        ...payment,
        amountLabel: formatCurrency(payment.amount),
        dateLabel: formatDate(payment.date),
      })),
    [payments],
  )

  return (
    <>
      <div className="mb-[20px]">
        <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
          Welcome, {user.fullName}
        </h1>
        <p className="mt-[10px] text-[13px] text-[#667085]">
          Your student dashboard for {user.hostelName}.
        </p>
      </div>

      <section className="mb-[18px] flex flex-col gap-4 rounded-[24px] bg-white px-[20px] py-[18px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-[12px]">
          {user.profilePicture ? (
            <img
              src={user.profilePicture}
              alt=""
              className="h-[52px] w-[52px] rounded-full object-cover"
            />
          ) : (
            <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#00265C] text-[14px] font-semibold text-white">
              {getInitials(user.fullName)}
            </span>
          )}
          <div>
            <p className="text-[16px] font-semibold text-[#121212]">{user.fullName}</p>
            <p className="mt-[4px] text-[13px] text-[#667085]">
              {session.studentId} · Room {user.roomNumber || '—'} · {floor}
            </p>
          </div>
        </div>
        <StatusBadge status={user.feeStatus} />
      </section>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total Fees"
          value={formatCurrency(user.monthlyFee)}
          change="Monthly"
          icon="wallet"
          iconBg="#00265C"
        />
        <MetricCard
          title="Paid Amount"
          value={formatCurrency(user.totalPaid)}
          change="+0%"
          icon="receipt"
          iconBg="#4CAF7A"
        />
        <MetricCard
          title="Outstanding Balance"
          value={formatCurrency(user.remainingBalance)}
          change={user.remainingBalance ? 'Due' : 'Cleared'}
          icon="receipt"
          iconBg="#EF8580"
        />
        <MetricCard
          title="Next Fee Due Date"
          value={formatDate(user.paymentDueDate)}
          change={user.feeStatus}
          icon="calendar"
          iconBg="#FF9800"
        />
      </div>

      <div className="mt-[16px] grid grid-cols-1 gap-[16px] lg:grid-cols-2">
        <section className="rounded-[24px] bg-white px-[20px] py-[18px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[15px] font-semibold text-[#121212]">Room Information</h2>
            <Link to={APP_ROUTES.room} className="text-[12px] font-semibold text-[#00265C]">
              View
            </Link>
          </div>
          <div className="mt-[16px] grid grid-cols-1 gap-[14px] sm:grid-cols-2">
            {[
              ['Hostel', user.hostelName],
              ['Room / Bed', `${user.roomNumber || '—'} · ${user.bedNumber || '—'}`],
              ['Floor', floor],
              ['Room Type', user.roomType || '—'],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-[12px] text-[#98A2B3]">{label}</p>
                <p className="mt-[6px] text-[14px] font-semibold text-[#121212]">{value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[24px] bg-white px-[20px] py-[18px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[15px] font-semibold text-[#121212]">Latest Announcements</h2>
            <Link to={APP_ROUTES.announcements} className="text-[12px] font-semibold text-[#00265C]">
              View all
            </Link>
          </div>
          <div className="mt-[14px] space-y-[10px]">
            {filteredAnnouncements.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className={`rounded-[14px] border px-[14px] py-[12px] ${
                  item.priority === 'Urgent'
                    ? 'border-[#F04438]/30 bg-[#FFF7F7]'
                    : item.priority === 'Important'
                      ? 'border-[#F59E0B]/35 bg-[#FFFBF5]'
                      : 'border-[#E8EAF0]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[13px] font-medium text-[#121212]">{item.title}</p>
                  <StatusBadge status={item.priority || 'Normal'} />
                </div>
                <p className="mt-[6px] line-clamp-2 text-[12px] text-[#667085]">{item.message}</p>
                <p className="mt-[6px] text-[11px] text-[#98A2B3]">{formatDate(item.publishDate)}</p>
              </div>
            ))}
            {filteredAnnouncements.length === 0 ? (
              <p className="rounded-[14px] border border-dashed border-[#E8EAF0] px-[14px] py-[24px] text-center text-[13px] text-[#98A2B3]">
                No announcements found
              </p>
            ) : null}
          </div>
        </section>
      </div>

      <div className="mt-[16px] grid grid-cols-1 gap-[16px] lg:grid-cols-2">
        <section className="rounded-[24px] bg-white px-[20px] py-[18px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[15px] font-semibold text-[#121212]">Recent Requests</h2>
            <Link to={APP_ROUTES.requests} className="text-[12px] font-semibold text-[#00265C]">
              View all
            </Link>
          </div>
          <div className="mt-[14px] space-y-[10px]">
            {requests.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-3 rounded-[14px] border border-[#E8EAF0] px-[14px] py-[12px]"
              >
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium text-[#121212]">{item.subject}</p>
                  <p className="mt-[4px] text-[11px] text-[#98A2B3]">
                    {item.requestCode} · {formatDate(item.submittedAt)}
                  </p>
                </div>
                <StatusBadge status={item.status} />
              </div>
            ))}
            {requests.length === 0 ? (
              <p className="rounded-[14px] border border-dashed border-[#E8EAF0] px-[14px] py-[24px] text-center text-[13px] text-[#98A2B3]">
                No requests yet
              </p>
            ) : null}
          </div>
        </section>

        <div>
          <SectionList
            title="Recent Payments"
            rows={paymentRows}
            search=""
            emptyText="No recent payments"
            minWidth="640px"
            columns={[
              { key: 'receiptNo', label: 'Receipt', width: '1fr', strong: true, mono: true },
              { key: 'amountLabel', label: 'Amount', width: '0.9fr', strong: true },
              { key: 'dateLabel', label: 'Date', width: '1fr' },
              { key: 'status', label: 'Status', width: '0.8fr', type: 'status' },
            ]}
          />
          <div className="mt-[10px] text-right">
            <Link to={APP_ROUTES.payments} className="text-[12px] font-semibold text-[#00265C]">
              Full payment history
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
