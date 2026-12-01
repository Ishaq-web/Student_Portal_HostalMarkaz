import { useAuth } from '../context/AuthContext'
import { formatDate, getInitials } from '../services/studentPortalService'

function InfoField({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="text-[12px] font-medium text-[#98A2B3]">{label}</p>
      <p className="mt-[8px] break-words text-[14px] font-semibold text-[#121212]">
        {value || '—'}
      </p>
    </div>
  )
}

export default function Profile() {
  const { user, session } = useAuth()

  return (
    <>
      <div className="mb-[20px]">
        <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
          My Profile
        </h1>
        <p className="mt-[10px] text-[13px] text-[#667085]">
          Personal, guardian, and academic information for your account only.
        </p>
      </div>

      <section className="mb-[16px] flex items-center gap-[14px] rounded-[24px] bg-white px-[20px] py-[18px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
        <span className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#00265C] text-[18px] font-semibold text-white">
          {getInitials(user.fullName)}
        </span>
        <div>
          <p className="text-[18px] font-semibold text-[#121212]">{user.fullName}</p>
          <p className="mt-[4px] text-[13px] text-[#667085]">
            {session.studentId} · {user.email}
          </p>
        </div>
      </section>

      <div className="space-y-[14px]">
        <section className="rounded-[24px] bg-white px-[18px] py-[18px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
          <h2 className="mb-[14px] text-[13px] font-semibold text-[#00265C]">Personal Information</h2>
          <div className="grid grid-cols-1 gap-x-[16px] gap-y-[18px] sm:grid-cols-2">
            <InfoField label="Full Name" value={user.fullName} />
            <InfoField label="Father Name" value={user.fatherName} />
            <InfoField label="Student ID" value={session.studentId} />
            <InfoField label="CNIC / B-Form" value={user.cnic} />
            <InfoField label="Phone" value={user.phone} />
            <InfoField label="Email" value={user.email} />
            <InfoField label="City" value={user.city} />
            <InfoField label="Admission Date" value={formatDate(user.admissionDate)} />
          </div>
        </section>

        <section className="rounded-[24px] bg-white px-[18px] py-[18px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
          <h2 className="mb-[14px] text-[13px] font-semibold text-[#00265C]">Guardian Details</h2>
          <div className="grid grid-cols-1 gap-x-[16px] gap-y-[18px] sm:grid-cols-2">
            <InfoField label="Guardian Name" value={user.guardianName} />
            <InfoField label="Relationship" value={user.relationship} />
            <InfoField label="Guardian Phone" value={user.guardianPhone} />
            <InfoField label="Address" value={user.permanentAddress} />
          </div>
        </section>

        <section className="rounded-[24px] bg-white px-[18px] py-[18px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
          <h2 className="mb-[14px] text-[13px] font-semibold text-[#00265C]">Academic Information</h2>
          <div className="grid grid-cols-1 gap-x-[16px] gap-y-[18px] sm:grid-cols-2">
            <InfoField label="Institution" value={user.institution} />
            <InfoField label="Department" value={user.department} />
            <InfoField label="Degree / Program" value={user.degree} />
            <InfoField label="Registration Number" value={user.registrationNumber} />
            <InfoField label="Academic Session" value={user.academicSession} />
          </div>
        </section>
      </div>
    </>
  )
}
