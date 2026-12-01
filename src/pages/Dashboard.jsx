import { useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import MetricCard from '../components/common/MetricCard'
import SectionList from '../components/common/SectionList'
import StatusBadge from '../components/common/StatusBadge'
import { useAuth } from '../context/AuthContext'
import {
  formatCurrency,
  formatDate,
  getInitials,
  getPaymentsForStudent,
  loadNotifications,
} from '../services/studentPortalService'

export default function Dashboard() {
  const { user, session } = useAuth()
  const { search = '' } = useOutletContext() || {}
  const query = search.trim().toLowerCase()

  const payments = useMemo(() => getPaymentsForStudent(user.id), [user.id])
  const notifications = useMemo(() => loadNotifications(user.id), [user.id])

  const filteredNotifications = notifications.filter(
    (item) =>
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.message.toLowerCase().includes(query),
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
          <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#00265C] text-[14px] font-semibold text-white">
            {getInitials(user.fullName)}
          </span>
          <div>
            <p className="text-[16px] font-semibold text-[#121212]">{user.fullName}</p>
            <p className="mt-[4px] text-[13px] text-[#667085]">
              {session.studentId} · {user.roomNumber} / {user.bedNumber}
            </p>
          </div>
        </div>
        <StatusBadge status={user.feeStatus} />
      </section>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Hostel" value={user.hostelName} change="Assigned" icon="home" iconBg="#00265C" />
        <MetricCard title="Monthly Fee" value={formatCurrency(user.monthlyFee)} change="+0%" icon="wallet" iconBg="#4CAF7A" />
        <MetricCard title="Paid Amount" value={formatCurrency(user.totalPaid)} change="+12%" icon="receipt" iconBg="#7894C8" />
        <MetricCard title="Remaining Dues" value={formatCurrency(user.remainingBalance)} change={user.remainingBalance ? '+6%' : '0%'} icon="receipt" iconBg="#EF8580" />
      </div>

      <div className="mt-[16px] grid grid-cols-1 gap-[16px] lg:grid-cols-2">
        <section className="rounded-[24px] bg-white px-[20px] py-[18px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
          <h2 className="text-[15px] font-semibold text-[#121212]">Profile Overview</h2>
          <div className="mt-[16px] grid grid-cols-1 gap-[14px] sm:grid-cols-2">
            {[
              ['Student ID', session.studentId],
              ['Room / Bed', `${user.roomNumber} · ${user.bedNumber}`],
              ['Admission Date', formatDate(user.admissionDate)],
              ['Due Date', formatDate(user.paymentDueDate)],
              ['Institution', user.institution],
              ['Guardian', user.guardianName],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-[12px] text-[#98A2B3]">{label}</p>
                <p className="mt-[6px] text-[14px] font-semibold text-[#121212]">{value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[24px] bg-white px-[20px] py-[18px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
          <h2 className="text-[15px] font-semibold text-[#121212]">Latest Notifications</h2>
          <div className="mt-[14px] space-y-[10px]">
            {filteredNotifications.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="rounded-[14px] border border-[#E8EAF0] px-[14px] py-[12px]"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[13px] font-medium text-[#121212]">{item.title}</p>
                  <span className="text-[11px] text-[#98A2B3]">{formatDate(item.date)}</span>
                </div>
                <p className="mt-[6px] text-[12px] text-[#667085]">{item.message}</p>
              </div>
            ))}
            {filteredNotifications.length === 0 ? (
              <p className="rounded-[14px] border border-dashed border-[#E8EAF0] px-[14px] py-[24px] text-center text-[13px] text-[#98A2B3]">
                No notifications found
              </p>
            ) : null}
          </div>
        </section>
      </div>

      <SectionList
        title="Recent Payments"
        rows={paymentRows}
        search=""
        emptyText="No payment history yet"
        minWidth="860px"
        showActions={false}
        pageSize={5}
        columns={[
          { key: 'receiptNo', label: 'Receipt', width: '1.1fr', strong: true, mono: true },
          { key: 'amountLabel', label: 'Amount', width: '1fr', strong: true },
          { key: 'dateLabel', label: 'Date', width: '1fr' },
          { key: 'method', label: 'Method', width: '1fr' },
          { key: 'status', label: 'Status', width: '0.9fr', type: 'status' },
        ]}
      />
    </>
  )
}
