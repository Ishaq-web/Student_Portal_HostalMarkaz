import { Navigate, Route, Routes } from 'react-router-dom'
import { APP_ROUTES } from '../constants/navigation'
import AuthLayout from '../layouts/AuthLayout'
import StudentLayout from '../layouts/StudentLayout'
import Announcements from '../pages/Announcements'
import ContactAdmin from '../pages/ContactAdmin'
import Dashboard from '../pages/Dashboard'
import Dues from '../pages/Dues'
import FirstLogin from '../pages/FirstLogin'
import ForgotPassword from '../pages/ForgotPassword'
import Login from '../pages/Login'
import MyRequests from '../pages/MyRequests'
import Notifications from '../pages/Notifications'
import PaymentHistory from '../pages/PaymentHistory'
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
        <Route path="dues" element={<Dues />} />
        <Route path="payments" element={<PaymentHistory />} />
        <Route path="fees" element={<Navigate to={APP_ROUTES.dues} replace />} />
        <Route path="announcements" element={<Announcements />} />
        <Route path="contact-admin" element={<ContactAdmin />} />
        <Route path="requests" element={<MyRequests />} />
        <Route path="complaints" element={<Navigate to={APP_ROUTES.requests} replace />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to={APP_ROUTES.login} replace />} />
    </Routes>
  )
}
