import MetricCard from '../components/common/MetricCard'
import { useAuth } from '../context/AuthContext'
import { formatDate } from '../services/studentPortalService'

function InfoField({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="text-[12px] font-medium text-[#98A2B3]">{label}</p>
      <p className="mt-[8px] text-[14px] font-semibold text-[#121212]">{value || '—'}</p>
    </div>
  )
}

export default function Room() {
  const { user } = useAuth()

  return (
    <>
      <div className="mb-[20px]">
        <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
          My Room
        </h1>
        <p className="mt-[10px] text-[13px] text-[#667085]">
          Your hostel room allocation details.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Hostel" value={user.hostelName} change="Assigned" icon="home" iconBg="#00265C" />
        <MetricCard title="Room" value={user.roomNumber} change="Active" icon="bed" iconBg="#FF9800" />
        <MetricCard title="Bed" value={user.bedNumber} change="Assigned" icon="bed" iconBg="#4CAF7A" />
        <MetricCard title="Room Type" value={user.roomType} change="Fixed" icon="home" iconBg="#7894C8" />
      </div>

      <section className="mt-[16px] rounded-[24px] bg-white px-[20px] py-[18px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
        <h2 className="text-[15px] font-semibold text-[#121212]">Hostel Information</h2>
        <div className="mt-[16px] grid grid-cols-1 gap-x-[16px] gap-y-[18px] sm:grid-cols-2">
          <InfoField label="Hostel Name" value={user.hostelName} />
          <InfoField label="City" value={user.hostelCity} />
          <InfoField label="Room Number" value={user.roomNumber} />
          <InfoField label="Bed Number" value={user.bedNumber} />
          <InfoField label="Room Type" value={user.roomType} />
          <InfoField label="Allocation Date" value={formatDate(user.allocationDate)} />
        </div>
      </section>
    </>
  )
}
