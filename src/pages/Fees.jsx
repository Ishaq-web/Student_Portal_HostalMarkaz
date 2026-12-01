import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import MetricCard from '../components/common/MetricCard'
import SectionList from '../components/common/SectionList'
import StatusBadge from '../components/common/StatusBadge'
import { useAuth } from '../context/AuthContext'
import {
  formatCurrency,
  formatDate,
  getPaymentsForStudent,
} from '../services/studentPortalService'

export default function Fees() {
  const { user, session } = useAuth()
  const { search = '' } = useOutletContext() || {}
  const [selected, setSelected] = useState(null)

  const payments = useMemo(() => getPaymentsForStudent(user.id), [user.id])

  const rows = useMemo(
    () =>
      payments.map((payment) => ({
        ...payment,
        amountLabel: formatCurrency(payment.amount),
        dateLabel: formatDate(payment.date),
      })),
    [payments],
  )

  const printReceipt = (payment) => {
    const win = window.open('', '_blank', 'width=720,height=900')
    if (!win) return
    win.document.write(`
      <html><head><title>Fee Receipt</title>
      <style>body{font-family:Arial;padding:32px;color:#121212}h1{margin:0;color:#00265C}.row{display:flex;justify-content:space-between;margin:8px 0;font-size:14px}.label{color:#667085}</style></head>
      <body>
        <h1>Hostel Markaz</h1>
        <p>${user.hostelName} · Student Fee Receipt</p>
        <hr/>
        <div class="row"><span class="label">Receipt</span><strong>${payment.receiptNo}</strong></div>
        <div class="row"><span class="label">Student</span><strong>${user.fullName} (${session.studentId})</strong></div>
        <div class="row"><span class="label">Room</span><strong>${user.roomNumber} / ${user.bedNumber}</strong></div>
        <div class="row"><span class="label">Amount</span><strong>${formatCurrency(payment.amount)}</strong></div>
        <div class="row"><span class="label">Date</span><strong>${formatDate(payment.date)}</strong></div>
        <div class="row"><span class="label">Method</span><strong>${payment.method}</strong></div>
        <div class="row"><span class="label">Reference</span><strong>${payment.referenceId || '—'}</strong></div>
        <div class="row"><span class="label">Status</span><strong>${payment.status}</strong></div>
      </body></html>`)
    win.document.close()
    win.print()
  }

  return (
    <>
      <div className="mb-[20px]">
        <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
          My Fees
        </h1>
        <p className="mt-[10px] text-[13px] text-[#667085]">
          View your fee summary, dues, and payment history.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Monthly Fee" value={formatCurrency(user.monthlyFee)} change="Fixed" icon="wallet" iconBg="#00265C" />
        <MetricCard title="Total Paid" value={formatCurrency(user.totalPaid)} change="+12%" icon="receipt" iconBg="#4CAF7A" />
        <MetricCard title="Remaining Balance" value={formatCurrency(user.remainingBalance)} change={user.remainingBalance ? '+6%' : '0%'} icon="receipt" iconBg="#EF8580" />
        <MetricCard title="Due Date" value={formatDate(user.paymentDueDate)} change={user.feeStatus} icon="bell" iconBg="#FF9800" />
      </div>

      <SectionList
        title="Payment History"
        rows={rows}
        search={search}
        searchKeys={['receiptNo', 'method', 'status', 'referenceId', 'amountLabel']}
        emptyText="No payments found for your account"
        minWidth="920px"
        onView={setSelected}
        onPrint={printReceipt}
        columns={[
          { key: 'receiptNo', label: 'Receipt', width: '1.1fr', strong: true, mono: true },
          { key: 'amountLabel', label: 'Amount', width: '1fr', strong: true },
          { key: 'dateLabel', label: 'Date', width: '1fr' },
          { key: 'method', label: 'Method', width: '1fr' },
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
                <h2 className="text-[22px] font-bold text-[#121212]">Payment Receipt</h2>
                <p className="mt-[8px] text-[13px] text-[#667085]">{selected.receiptNo}</p>
              </div>
              <StatusBadge status={selected.status} />
            </div>
            <div className="mt-[20px] grid grid-cols-1 gap-[16px] rounded-[20px] border border-[#EEF0F4] px-[18px] py-[18px] sm:grid-cols-2">
              {[
                ['Amount', formatCurrency(selected.amount)],
                ['Date', formatDate(selected.date)],
                ['Method', selected.method],
                ['Reference', selected.referenceId || '—'],
                ['Notes', selected.notes || '—'],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[12px] text-[#98A2B3]">{label}</p>
                  <p className="mt-[8px] text-[14px] font-semibold text-[#121212]">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-[22px] grid grid-cols-2 gap-[12px]">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => printReceipt(selected)}
                className="rounded-full bg-[#00265C] px-[16px] py-[12px] text-[13px] font-semibold text-white"
              >
                Print Receipt
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
