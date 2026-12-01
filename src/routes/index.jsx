import { Navigate, Route, Routes } from 'react-router-dom'
import { APP_ROUTES } from '../constants/navigation'
import AuthLayout from '../layouts/AuthLayout'
import StudentLayout from '../layouts/StudentLayout'
import Complaints from '../pages/Complaints'
import Dashboard from '../pages/Dashboard'
import Fees from '../pages/Fees'
import FirstLogin from '../pages/FirstLogin'
import ForgotPassword from '../pages/ForgotPassword'
import Login from '../pages/Login'
import Notifications from '../pages/Notifications'
import Profile from '../pages/Profile'
import ResetPassword from '../pages/ResetPassword'
import Room from '../pages/Room'
import Settings from '../pages/Settings'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="reset-password" element={<ResetPassword />} />
      </Route>

      <Route path="first-login" element={<FirstLogin />} />

      <Route element={<StudentLayout />}>
        <Route index element={<Navigate to={APP_ROUTES.dashboard} replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="profile" element={<Profile />} />
        <Route path="room" element={<Room />} />
        <Route path="fees" element={<Fees />} />
        <Route path="complaints" element={<Complaints />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to={APP_ROUTES.login} replace />} />
    </Routes>
  )
}
