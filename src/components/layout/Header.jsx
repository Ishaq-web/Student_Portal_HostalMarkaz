import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bell, LogOut, Search } from 'lucide-react'
import BrandMark from './BrandMark'
import ConfirmModal from '../common/ConfirmModal'
import { APP_ROUTES } from '../../constants/navigation'
import { getInitials } from '../../services/studentPortalService'
import { useAuth } from '../../context/AuthContext'

export default function Header({ search, onSearchChange, showMobileLogo = false }) {
  const navigate = useNavigate()
  const { user, session, logout } = useAuth()
  const [logoutOpen, setLogoutOpen] = useState(false)

  return (
    <>
      <header
        className={`flex items-center justify-end gap-[10px] bg-[#F3F4F6] ${
          showMobileLogo ? 'h-[56px] px-[12px]' : 'h-[78px] gap-[14px] px-[24px]'
        }`}
      >
        {showMobileLogo ? (
          <div className="mr-auto min-w-0">
            <BrandMark compact />
          </div>
        ) : null}

        <label
          className={`relative block min-w-0 ${
            showMobileLogo ? 'w-full max-w-[140px] sm:max-w-[180px]' : 'w-[240px] max-w-[36vw]'
          }`}
        >
          <Search
            size={15}
            className="pointer-events-none absolute top-1/2 left-[14px] -translate-y-1/2 text-[#9AA1B2]"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search"
            className={`w-full rounded-full border-0 bg-white pr-[16px] pl-[40px] font-syne text-[13px] text-[#121212] shadow-[0_2px_10px_rgba(17,24,39,0.05)] outline-none placeholder:text-[#9AA1B2] focus:ring-2 focus:ring-[#1A2340]/15 ${
              showMobileLogo ? 'h-[38px]' : 'h-[42px]'
            }`}
          />
        </label>

        <Link
          to={APP_ROUTES.notifications}
          title="Notifications"
          aria-label="Notifications"
          className={`inline-flex shrink-0 items-center justify-center rounded-full bg-white text-[#344054] shadow-[0_2px_10px_rgba(17,24,39,0.05)] transition-colors hover:text-[#00265C] ${
            showMobileLogo ? 'h-[38px] w-[38px]' : 'h-[42px] w-[42px]'
          }`}
        >
          <Bell size={16} strokeWidth={1.9} />
        </Link>

        <Link
          to={APP_ROUTES.profile}
          title="My Profile"
          className={`flex items-center gap-[8px] rounded-full bg-white py-[4px] pr-[14px] pl-[4px] shadow-[0_2px_10px_rgba(17,24,39,0.05)] transition-opacity hover:opacity-90 ${
            showMobileLogo ? 'h-[38px] pr-[8px] sm:pr-[14px]' : 'h-[42px]'
          }`}
        >
          {user?.profilePicture ? (
            <img
              src={user.profilePicture}
              alt=""
              className={`rounded-full object-cover ${
                showMobileLogo ? 'h-[30px] w-[30px]' : 'h-[35px] w-[35px]'
              }`}
            />
          ) : (
            <span
              className={`flex items-center justify-center rounded-full bg-[#00265C] font-syne text-[11px] font-semibold text-white ${
                showMobileLogo ? 'h-[30px] w-[30px]' : 'h-[35px] w-[35px]'
              }`}
            >
              {getInitials(user?.fullName || 'ST')}
            </span>
          )}
          <div
            className={`pr-[2px] font-syne leading-[1.15] ${
              showMobileLogo ? 'hidden min-[420px]:block' : ''
            }`}
          >
            <p className="text-[13px] font-semibold text-[#121212]">
              {user?.fullName || 'Student'}
            </p>
            <p className="text-[10px] text-[#8B92A5]">{session?.studentId || 'Student'}</p>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setLogoutOpen(true)}
          className={`inline-flex items-center justify-center gap-[6px] rounded-full border border-[#E6EAF0] bg-white font-syne text-[13px] font-semibold text-[#344054] shadow-[0_2px_10px_rgba(17,24,39,0.05)] transition-colors hover:border-[#F04438] hover:text-[#F04438] ${
            showMobileLogo ? 'h-[38px] px-[10px]' : 'h-[42px] px-[14px]'
          }`}
          aria-label="Logout"
        >
          <LogOut size={15} strokeWidth={1.9} />
          <span className={showMobileLogo ? 'hidden sm:inline' : ''}>Logout</span>
        </button>
      </header>

      <ConfirmModal
        open={logoutOpen}
        title="Logout?"
        description="Are you sure you want to logout? Only your session will be cleared."
        confirmLabel="Logout"
        onCancel={() => setLogoutOpen(false)}
        onConfirm={() => {
          setLogoutOpen(false)
          logout()
          navigate(APP_ROUTES.login, { replace: true })
        }}
      />
    </>
  )
}
