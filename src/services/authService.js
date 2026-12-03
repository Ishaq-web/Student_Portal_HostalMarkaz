/**
 * DEMO authentication only for Student Portal.
 * Not production-secure. Production must hash passwords on the backend and issue
 * secure HTTP-only cookies / tokens. Students can only access their own records.
 */

import {
  AUTH_STORAGE_KEY,
  DEMO_ACCOUNTS,
  PROFILE_OVERRIDES_STORAGE_KEY,
} from '../data/studentDemo'
import { APP_ROLE, ROLES } from '../constants/roles'

const EDITABLE_PROFILE_FIELDS = [
  'fullName',
  'email',
  'phone',
  'fatherName',
  'guardianName',
  'guardianPhone',
  'relationship',
  'emergencyContact',
  'permanentAddress',
  'city',
  'profilePicture',
]

export const CREDENTIALS_STORAGE_KEY = 'hostel-markaz-student-credentials-v1'
export const RESET_STORAGE_KEY = 'hostel-markaz-student-reset-v1'
export const AUTH_EVENT = 'hostel-markaz-student-auth-updated'

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function getCredentialOverrides() {
  return readJson(CREDENTIALS_STORAGE_KEY, {})
}

function saveCredentialOverrides(map) {
  localStorage.setItem(CREDENTIALS_STORAGE_KEY, JSON.stringify(map))
}

function getProfileOverrides() {
  return readJson(PROFILE_OVERRIDES_STORAGE_KEY, {})
}

function saveProfileOverrides(map) {
  localStorage.setItem(PROFILE_OVERRIDES_STORAGE_KEY, JSON.stringify(map))
}

function applyProfileOverrides(profile, studentId) {
  if (!profile) return profile
  const override = getProfileOverrides()[studentId] || {}
  return { ...profile, ...override }
}

const ADMIN_STUDENTS_STORAGE_KEY = 'hostel-markaz-admin-students'

function profileFromAdminStudent(student) {
  return {
    id: student.id,
    fullName: student.fullName || '',
    fatherName: student.fatherName || '',
    gender: student.gender || '',
    dateOfBirth: student.dateOfBirth || '',
    cnic: student.cnic || '',
    email: student.email || '',
    phone: student.phone || '',
    permanentAddress: student.permanentAddress || '',
    city: student.city || '',
    guardianName: student.guardianName || '',
    relationship: student.relationship || '',
    guardianPhone: student.guardianPhone || '',
    institution: student.institution || '',
    department: student.department || '',
    degree: student.degree || '',
    registrationNumber: student.registrationNumber || '',
    academicSession: student.academicSession || '',
    admissionDate: student.admissionDate || '',
    profilePicture: student.profilePicture || '',
    hostelName: student.hostelName || '',
    hostelCity: '',
    roomNumber: student.roomNumber || '',
    bedNumber: student.bedNumber || '',
    roomType: student.accommodationType || '',
    allocationDate: student.admissionDate || '',
    monthlyFee: Number(student.monthlyFee || 0),
    securityDeposit: Number(student.securityDeposit || 0),
    totalPaid: Number(student.initialPayment || 0),
    remainingBalance: Number(student.remainingBalance || 0),
    feeStatus: student.feeStatus || 'Unpaid',
    paymentDueDate: student.paymentDueDate || '',
  }
}

function resolveAdminStudentAccount(studentId) {
  const id = String(studentId || '').trim().toUpperCase()
  try {
    const raw = localStorage.getItem(ADMIN_STUDENTS_STORAGE_KEY)
    if (!raw) return null
    const list = JSON.parse(raw)
    if (!Array.isArray(list)) return null
    const student = list.find(
      (item) => String(item.studentId || '').trim().toUpperCase() === id,
    )
    if (!student || !student.password) return null
    const overrides = getCredentialOverrides()[student.studentId] || {}
    return {
      studentId: student.studentId,
      password: overrides.password ?? student.password,
      mustChangePassword: overrides.mustChangePassword ?? false,
      profile: applyProfileOverrides(profileFromAdminStudent(student), student.studentId),
    }
  } catch {
    return null
  }
}

function resolveAccount(studentId) {
  const id = String(studentId || '').trim().toUpperCase()
  const base = DEMO_ACCOUNTS.find((item) => item.studentId.toUpperCase() === id)
  if (base) {
    const overrides = getCredentialOverrides()[base.studentId] || {}
    return {
      ...base,
      profile: applyProfileOverrides(base.profile, base.studentId),
      password: overrides.password ?? base.password,
      mustChangePassword:
        overrides.mustChangePassword ?? Boolean(base.mustChangePassword),
    }
  }

  return resolveAdminStudentAccount(id)
}

export function getStoredSession() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed?.studentId || !parsed?.profile?.id) return null
    if (parsed.role && parsed.role !== ROLES.STUDENT) return null
    return parsed
  } catch {
    return null
  }
}

export function saveSession(session) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session))
  window.dispatchEvent(new CustomEvent(AUTH_EVENT))
}

export function clearSession() {
  localStorage.removeItem(AUTH_STORAGE_KEY)
  window.dispatchEvent(new CustomEvent(AUTH_EVENT))
}

/**
 * Demo authentication only.
 * Production must validate credentials and issue tokens via backend.
 */
export function loginWithCredentials(studentId, password) {
  const id = String(studentId || '').trim().toUpperCase()
  const pass = String(password || '')

  if (!id || !pass) {
    return { ok: false, error: 'Student ID and password are required' }
  }

  const account = resolveAccount(id)
  if (!account || account.password !== pass) {
    return { ok: false, error: 'Invalid Student ID or password' }
  }

  const session = {
    studentId: account.studentId,
    profileId: account.profile.id,
    profile: account.profile,
    role: APP_ROLE,
    mustChangePassword: Boolean(account.mustChangePassword),
    loggedInAt: new Date().toISOString(),
  }

  saveSession(session)
  return { ok: true, session }
}

export function requestPasswordReset({ studentId, email }) {
  const id = String(studentId || '').trim().toUpperCase()
  const mail = String(email || '').trim().toLowerCase()
  if (!id || !mail) {
    return { ok: false, error: 'Student ID and email are required' }
  }

  const account = resolveAccount(id)
  const matches =
    account && String(account.profile.email || '').trim().toLowerCase() === mail

  const token = `stu-reset-${Date.now().toString(36)}`
  if (matches) {
    localStorage.setItem(
      RESET_STORAGE_KEY,
      JSON.stringify({
        token,
        studentId: account.studentId,
        expiresAt: Date.now() + 1000 * 60 * 30,
      }),
    )
  }

  return {
    ok: true,
    demoToken: matches ? token : null,
    message:
      'If this Student ID and email match, a reset link would be emailed. Demo reset UI is available when the account exists.',
  }
}

export function resetPasswordWithToken({ token, password }) {
  const trimmedPassword = String(password || '')
  if (!token) return { ok: false, error: 'Reset token is required' }
  if (trimmedPassword.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters', field: 'password' }
  }

  const payload = readJson(RESET_STORAGE_KEY, null)
  if (!payload?.token || payload.token !== token) {
    return { ok: false, error: 'Invalid or expired reset token' }
  }
  if (payload.expiresAt && Date.now() > payload.expiresAt) {
    localStorage.removeItem(RESET_STORAGE_KEY)
    return { ok: false, error: 'Reset token has expired' }
  }

  const overrides = getCredentialOverrides()
  overrides[payload.studentId] = {
    ...(overrides[payload.studentId] || {}),
    password: trimmedPassword,
    mustChangePassword: false,
  }
  saveCredentialOverrides(overrides)
  localStorage.removeItem(RESET_STORAGE_KEY)
  return { ok: true }
}

export function changePassword({ currentPassword, newPassword }) {
  const session = getStoredSession()
  if (!session) return { ok: false, error: 'Not authenticated' }

  const account = resolveAccount(session.studentId)
  if (!account) return { ok: false, error: 'Account not found' }
  if (account.password !== currentPassword) {
    return { ok: false, error: 'Current password is incorrect', field: 'currentPassword' }
  }
  if (!newPassword || newPassword.length < 6) {
    return { ok: false, error: 'New password must be at least 6 characters', field: 'newPassword' }
  }

  const overrides = getCredentialOverrides()
  overrides[account.studentId] = {
    ...(overrides[account.studentId] || {}),
    password: newPassword,
    mustChangePassword: false,
  }
  saveCredentialOverrides(overrides)

  const nextSession = {
    ...session,
    mustChangePassword: false,
  }
  saveSession(nextSession)
  return { ok: true, session: nextSession }
}

export function completeFirstLoginPasswordChange({ newPassword, confirmPassword }) {
  const session = getStoredSession()
  if (!session) return { ok: false, error: 'Not authenticated' }
  if (!session.mustChangePassword) {
    return { ok: false, error: 'Password change is not required' }
  }
  if (!newPassword || newPassword.length < 6) {
    return { ok: false, error: 'New password must be at least 6 characters', field: 'newPassword' }
  }
  if (newPassword !== confirmPassword) {
    return { ok: false, error: 'Passwords do not match', field: 'confirmPassword' }
  }

  const account = resolveAccount(session.studentId)
  if (!account) return { ok: false, error: 'Account not found' }

  const overrides = getCredentialOverrides()
  overrides[account.studentId] = {
    ...(overrides[account.studentId] || {}),
    password: newPassword,
    mustChangePassword: false,
  }
  saveCredentialOverrides(overrides)

  const nextSession = { ...session, mustChangePassword: false }
  saveSession(nextSession)
  return { ok: true, session: nextSession }
}

export function assertOwnRecord(session, recordOwnerId) {
  return Boolean(session?.profileId && session.profileId === recordOwnerId)
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim())
}

/**
 * Demo-only profile update for the logged-in student.
 * Persists editable fields in profile overrides + session.
 * Does not change Student ID, room, admission date, dues, or payments.
 */
export function updateStudentProfile(patch = {}) {
  const session = getStoredSession()
  if (!session?.profile || !session.studentId) {
    return { ok: false, error: 'Not authenticated' }
  }

  const nextPatch = {}
  EDITABLE_PROFILE_FIELDS.forEach((key) => {
    if (Object.prototype.hasOwnProperty.call(patch, key)) {
      nextPatch[key] = typeof patch[key] === 'string' ? patch[key].trim() : patch[key]
    }
  })

  if (!nextPatch.fullName) {
    return { ok: false, error: 'Full name is required', field: 'fullName' }
  }
  if (!nextPatch.email || !isValidEmail(nextPatch.email)) {
    return { ok: false, error: 'Enter a valid email address', field: 'email' }
  }
  if (!nextPatch.phone) {
    return { ok: false, error: 'Phone number is required', field: 'phone' }
  }

  const overrides = getProfileOverrides()
  const previous = overrides[session.studentId] || {}
  overrides[session.studentId] = { ...previous, ...nextPatch }
  saveProfileOverrides(overrides)

  const nextSession = {
    ...session,
    profile: {
      ...session.profile,
      ...nextPatch,
    },
  }
  saveSession(nextSession)
  return { ok: true, session: nextSession }
}
