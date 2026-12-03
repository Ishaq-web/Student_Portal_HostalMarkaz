import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import MetricCard from '../components/common/MetricCard'
import StatusBadge from '../components/common/StatusBadge'
import { APP_ROUTES } from '../constants/navigation'
import { useAuth } from '../context/AuthContext'
import { formatCurrency, formatDate } from '../services/studentPortalService'

export default function Dues() {
  const { user, session } = useAuth()
  const outstanding = Number(user.remainingBalance || 0)
  const isOverdue =
    user.paymentDueDate &&
    new Date(user.paymentDueDate) < new Date(new Date().toDateString()) &&
    outstanding > 0

  const summaryRows = useMemo(
    () => [
      ['Student ID', session.studentId],
      ['Monthly Fee', formatCurrency(user.monthlyFee)],
      ['Paid Amount', formatCurrency(user.totalPaid)],
      ['Outstanding Balance', formatCurrency(outstanding)],
      ['Next Fee Due Date', formatDate(user.paymentDueDate)],
      ['Fee Status', isOverdue ? 'Overdue' : user.feeStatus],
    ],
    [session.studentId, user, outstanding, isOverdue],
  )

  return (
    <>
      <div className="mb-[20px] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
            My Dues
          </h1>
          <p className="mt-[10px] text-[13px] text-[#667085]">
            Track your outstanding hostel balance and next due date.
          </p>
        </div>
        <Link
          to={APP_ROUTES.payments}
          className="inline-flex h-[42px] shrink-0 items-center justify-center rounded-full border border-[#E6EAF0] bg-white px-[18px] text-[13px] font-semibold text-[#344054] hover:border-[#00265C] hover:text-[#00265C]"
        >
          View Payment History
        </Link>
      </div>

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
          value={formatCurrency(outstanding)}
          change={outstanding ? 'Due' : 'Cleared'}
          icon="receipt"
          iconBg="#EF8580"
        />
        <MetricCard
          title="Next Due Date"
          value={formatDate(user.paymentDueDate)}
          change={isOverdue ? 'Overdue' : user.feeStatus}
          icon="calendar"
          iconBg="#FF9800"
        />
      </div>

      <section className="mt-[18px] rounded-[24px] bg-white px-[20px] py-[18px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
        <div className="mb-[14px] flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[15px] font-semibold text-[#121212]">Dues Summary</h2>
          <StatusBadge status={isOverdue ? 'Overdue' : user.feeStatus} />
        </div>
        <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
          {summaryRows.map(([label, value]) => (
            <div key={label}>
              <p className="text-[12px] text-[#98A2B3]">{label}</p>
              <p className="mt-[6px] text-[14px] font-semibold text-[#121212]">{value}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
