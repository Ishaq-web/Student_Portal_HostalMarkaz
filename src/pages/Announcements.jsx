import { useEffect, useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import StatusBadge from '../components/common/StatusBadge'
import { useAuth } from '../context/AuthContext'
import {
  ANNOUNCEMENTS_EVENT,
  getAnnouncementsForStudent,
} from '../services/announcementService'
import { formatDate } from '../services/studentPortalService'

export default function Announcements() {
  const { user } = useAuth()
  const { search: headerSearch = '' } = useOutletContext() || {}
  const [search, setSearch] = useState('')
  const [tick, setTick] = useState(0)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const refresh = () => setTick((value) => value + 1)
    window.addEventListener(ANNOUNCEMENTS_EVENT, refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener(ANNOUNCEMENTS_EVENT, refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  useEffect(() => {
    setSearch(headerSearch)
  }, [headerSearch])

  const announcements = useMemo(() => getAnnouncementsForStudent(user), [user, tick])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return announcements
    return announcements.filter(
      (item) =>
        item.title?.toLowerCase().includes(q) ||
        item.message?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q) ||
        item.announcementCode?.toLowerCase().includes(q),
    )
  }, [announcements, search])

  return (
    <>
      <div className="mb-[20px]">
        <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
          Announcements
        </h1>
        <p className="mt-[10px] text-[13px] text-[#667085]">
          Published hostel notices for your account. Important and Urgent items are highlighted.
        </p>
      </div>

      <div className="mb-[14px]">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search announcements"
          className="h-[38px] w-full max-w-[280px] rounded-full border border-[#E6EAF0] bg-[#FCFCFC] px-[16px] text-[13px] outline-none focus:border-[#00265C]"
        />
      </div>

      <div className="space-y-[10px]">
        {filtered.length ? (
          filtered.map((item) => {
            const highlight =
              item.priority === 'Urgent'
                ? 'border-[#F04438]/35 bg-[#FFF7F7]'
                : item.priority === 'Important'
                  ? 'border-[#F59E0B]/40 bg-[#FFFBF5]'
                  : 'border-[#E8EAF0] bg-white'

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className={`flex w-full flex-col gap-2 rounded-[14px] border px-[16px] py-[14px] text-left shadow-[0_8px_24px_rgba(16,24,40,0.04)] transition-colors hover:border-[#00265C]/35 sm:flex-row sm:items-start sm:justify-between ${highlight}`}
              >
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[#121212]">{item.title}</p>
                  <p className="mt-[6px] line-clamp-2 text-[13px] text-[#667085]">{item.message}</p>
                  <p className="mt-[8px] text-[11px] text-[#98A2B3]">
                    {item.announcementCode || item.id} · {item.category}
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-[8px]">
                  <StatusBadge status={item.priority || 'Normal'} />
                  <span className="text-[11px] text-[#98A2B3]">
                    {formatDate(item.publishDate)}
                  </span>
                </div>
              </button>
            )
          })
        ) : (
          <p className="rounded-[14px] border border-dashed border-[#E8EAF0] bg-white px-[16px] py-[28px] text-center text-[13px] text-[#98A2B3]">
            No active announcements for you
          </p>
        )}
      </div>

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
                <h2 className="text-[22px] font-bold text-[#121212]">Announcement Details</h2>
                <p className="mt-[8px] text-[13px] text-[#667085]">
                  {selected.announcementCode || selected.id}
                </p>
              </div>
              <StatusBadge status={selected.priority || 'Normal'} />
            </div>
            <div className="mt-[20px] space-y-[14px] rounded-[20px] border border-[#EEF0F4] px-[18px] py-[18px]">
              <div>
                <p className="text-[12px] text-[#98A2B3]">Title</p>
                <p className="mt-[8px] text-[14px] font-semibold text-[#121212]">{selected.title}</p>
              </div>
              <div>
                <p className="text-[12px] text-[#98A2B3]">Category</p>
                <p className="mt-[8px] text-[14px] font-semibold text-[#121212]">
                  {selected.category}
                </p>
              </div>
              <div>
                <p className="text-[12px] text-[#98A2B3]">Date</p>
                <p className="mt-[8px] text-[14px] font-semibold text-[#121212]">
                  {formatDate(selected.publishDate)}
                </p>
              </div>
              <div>
                <p className="text-[12px] text-[#98A2B3]">Message</p>
                <p className="mt-[8px] text-[14px] font-semibold whitespace-pre-wrap text-[#121212]">
                  {selected.message}
                </p>
              </div>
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
