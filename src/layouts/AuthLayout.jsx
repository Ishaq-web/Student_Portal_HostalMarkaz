import { Navigate, Outlet } from 'react-router-dom'
import BrandMark from '../components/layout/BrandMark'
import { APP_ROUTES } from '../constants/navigation'
import { useAuth } from '../context/AuthContext'

export default function AuthLayout() {
  const { isAuthenticated, loading, mustChangePassword } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F3F4F6] font-syne text-[14px] text-[#667085]">
        Loading...
      </div>
    )
  }

  if (isAuthenticated && mustChangePassword) {
    return <Navigate to={APP_ROUTES.firstLogin} replace />
  }

  if (isAuthenticated) {
    return <Navigate to={APP_ROUTES.dashboard} replace />
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F3F4F6] px-[16px] py-[24px]">
      <div className="w-full max-w-[440px]">
        <div className="mb-[20px] flex justify-center">
          <BrandMark />
        </div>
        <Outlet />
      </div>
    </div>
  )
}
