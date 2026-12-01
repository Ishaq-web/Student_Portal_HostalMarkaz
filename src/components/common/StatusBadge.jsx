export default function StatusBadge({ status }) {
  const styles = {
    Paid: 'bg-[#EAF8F0] text-[#12B76A]',
    Resolved: 'bg-[#EAF8F0] text-[#12B76A]',
    Active: 'bg-[#EAF8F0] text-[#12B76A]',
    Read: 'bg-[#EAF8F0] text-[#12B76A]',
    Partial: 'bg-[#FFF4E5] text-[#F59E0B]',
    Pending: 'bg-[#FFF4E5] text-[#F59E0B]',
    Unread: 'bg-[#FFF4E5] text-[#F59E0B]',
    'In Progress': 'bg-[#FFF4E5] text-[#F59E0B]',
    Unpaid: 'bg-[#FDECEC] text-[#F04438]',
    Overdue: 'bg-[#FDECEC] text-[#F04438]',
    Failed: 'bg-[#FDECEC] text-[#F04438]',
  }

  return (
    <span
      className={`inline-flex rounded-full px-[12px] py-[4px] text-[12px] font-semibold ${
        styles[status] || 'bg-[#F3F4F6] text-[#667085]'
      }`}
    >
      {status}
    </span>
  )
}
