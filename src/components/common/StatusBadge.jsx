export default function StatusBadge({ status }) {
  const styles = {
    Paid: 'bg-[#EAF8F0] text-[#12B76A]',
    Resolved: 'bg-[#EAF8F0] text-[#12B76A]',
    Active: 'bg-[#EAF8F0] text-[#12B76A]',
    Read: 'bg-[#EAF8F0] text-[#12B76A]',
    Published: 'bg-[#EAF8F0] text-[#12B76A]',
    Partial: 'bg-[#FFF4E5] text-[#F59E0B]',
    Pending: 'bg-[#FFF4E5] text-[#F59E0B]',
    Unread: 'bg-[#FFF4E5] text-[#F59E0B]',
    'In Progress': 'bg-[#FFF4E5] text-[#F59E0B]',
    Important: 'bg-[#FFF4E5] text-[#F59E0B]',
    Unpaid: 'bg-[#FDECEC] text-[#F04438]',
    Overdue: 'bg-[#FDECEC] text-[#F04438]',
    Failed: 'bg-[#FDECEC] text-[#F04438]',
    Rejected: 'bg-[#FDECEC] text-[#F04438]',
    Urgent: 'bg-[#FDECEC] text-[#F04438]',
    Normal: 'bg-[#EEF4FF] text-[#00265C]',
  }

  return (
    <span
      className={`inline-flex w-fit items-center rounded-full px-[8px] py-[2px] text-[11px] leading-none font-semibold whitespace-nowrap ${
        styles[status] || 'bg-[#F3F4F6] text-[#667085]'
      }`}
    >
      {status}
    </span>
  )
}
