import {
  COMPLAINTS_STORAGE_KEY,
  DEMO_COMPLAINTS,
  DEMO_NOTIFICATIONS,
  DEMO_PAYMENTS,
  NOTIFICATIONS_STORAGE_KEY,
  PAYMENTS_STORAGE_KEY,
  SETTINGS_STORAGE_KEY,
} from '../data/studentDemo'
import {
  announcementToNotification,
  getAnnouncementsForStudent,
} from './announcementService'
import { getStoredSession, saveSession } from './authService'

const NOTIFICATION_TYPE_SETTING = {
  fee: 'notifyFees',
  announcement: 'notifyAnnouncements',
  complaint: 'notifyComplaints',
}

export function formatCurrency(amount) {
  return `PKR ${Number(amount || 0).toLocaleString('en-PK')}`
}

export function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

export function resolveStudentFloor(student) {
  if (!student) return '—'
  if (student.floor || student.roomFloor) return student.floor || student.roomFloor
  try {
    const raw = localStorage.getItem('hostel-markaz-admin-rooms')
    const rooms = raw ? JSON.parse(raw) : []
    if (!Array.isArray(rooms)) return '—'
    const room = rooms.find((item) => item.number === student.roomNumber)
    return room?.floor || '—'
  } catch {
    return '—'
  }
}

function readStorageMap(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function writeStorageMap(key, map) {
  localStorage.setItem(key, JSON.stringify(map))
}

export function loadPayments(profileId) {
  try {
    const raw = localStorage.getItem(PAYMENTS_STORAGE_KEY)
    if (!raw) return [...(DEMO_PAYMENTS[profileId] || [])]
    const parsed = JSON.parse(raw)
    const all = parsed && typeof parsed === 'object' ? parsed : {}
    const list = Array.isArray(all[profileId]) ? all[profileId] : DEMO_PAYMENTS[profileId] || []
    return [...list]
  } catch {
    return [...(DEMO_PAYMENTS[profileId] || [])]
  }
}

export function getPaymentsForStudent(profileId) {
  return loadPayments(profileId)
}

export function savePayments(profileId, payments) {
  const all = readStorageMap(PAYMENTS_STORAGE_KEY)
  all[profileId] = payments
  writeStorageMap(PAYMENTS_STORAGE_KEY, all)
}

function todayIsoDate() {
  return new Date().toISOString().slice(0, 10)
}

function applyFeeStatus(profile) {
  const remaining = Number(profile.remainingBalance) || 0
  if (remaining <= 0) {
    profile.remainingBalance = 0
    profile.feeStatus = 'Paid'
  } else if (remaining < Number(profile.monthlyFee) || profile.feeStatus === 'Partial') {
    profile.feeStatus = 'Partial'
  }
  return profile
}

/**
 * Demo-only fee payment: updates local payment history and session profile.
 */
export function payStudentFeeItem(profileId, { paymentId = null, settleAll = false } = {}) {
  const session = getStoredSession()
  if (!session?.profile || session.profileId !== profileId) {
    return { ok: false, error: 'Not authenticated' }
  }

  const profile = { ...session.profile }
  const payments = loadPayments(profileId).map((item) => ({ ...item }))
  const today = todayIsoDate()

  if (paymentId) {
    const index = payments.findIndex((item) => item.id === paymentId)
    if (index === -1) return { ok: false, error: 'Payment not found' }
    const payment = payments[index]
    if (payment.status === 'Paid') return { ok: false, error: 'This payment is already settled' }

    const amount = Number(payment.amount) || 0
    payments[index] = { ...payment, status: 'Paid', date: today }
    profile.totalPaid = (Number(profile.totalPaid) || 0) + amount
    profile.remainingBalance = Math.max(0, (Number(profile.remainingBalance) || 0) - amount)
    applyFeeStatus(profile)
    savePayments(profileId, payments)
    const nextSession = { ...session, profile }
    saveSession(nextSession)
    return { ok: true, session: nextSession, payments, amount }
  }

  if (settleAll) {
    const amount = Number(profile.remainingBalance) || 0
    if (amount <= 0) return { ok: false, error: 'No outstanding dues' }

    const nextPayments = payments.map((item) =>
      item.status === 'Pending' ? { ...item, status: 'Paid', date: today } : item,
    )
    const receiptNo = `HM-PAY-${String(Date.now()).slice(-6)}`
    nextPayments.unshift({
      id: `pay-${Date.now()}`,
      receiptNo,
      amount,
      date: today,
      method: 'Online',
      referenceId: `STU-${Date.now().toString(36).toUpperCase()}`,
      status: 'Paid',
      notes: 'Outstanding balance settled',
    })

    profile.totalPaid = (Number(profile.totalPaid) || 0) + amount
    profile.remainingBalance = 0
    applyFeeStatus(profile)
    savePayments(profileId, nextPayments)
    const nextSession = { ...session, profile }
    saveSession(nextSession)
    return { ok: true, session: nextSession, payments: nextPayments, amount }
  }

  return { ok: false, error: 'Invalid payment request' }
}

export function loadComplaints(profileId) {
  try {
    const raw = localStorage.getItem(COMPLAINTS_STORAGE_KEY)
    if (!raw) return [...(DEMO_COMPLAINTS[profileId] || [])]
    const parsed = JSON.parse(raw)
    const all = parsed && typeof parsed === 'object' ? parsed : {}
    const list = Array.isArray(all[profileId]) ? all[profileId] : DEMO_COMPLAINTS[profileId] || []
    return list.filter((item) => item.ownerId === profileId || !item.ownerId)
  } catch {
    return [...(DEMO_COMPLAINTS[profileId] || [])]
  }
}

export function saveComplaints(profileId, complaints) {
  let all = {}
  try {
    const raw = localStorage.getItem(COMPLAINTS_STORAGE_KEY)
    all = raw ? JSON.parse(raw) : {}
  } catch {
    all = {}
  }
  all[profileId] = complaints.map((item) => ({ ...item, ownerId: profileId }))
  localStorage.setItem(COMPLAINTS_STORAGE_KEY, JSON.stringify(all))
}

export function loadNotifications(profileId) {
  try {
    const raw = localStorage.getItem(NOTIFICATIONS_STORAGE_KEY)
    if (!raw) return [...(DEMO_NOTIFICATIONS[profileId] || [])]
    const parsed = JSON.parse(raw)
    const all = parsed && typeof parsed === 'object' ? parsed : {}
    const list = Array.isArray(all[profileId])
      ? all[profileId]
      : DEMO_NOTIFICATIONS[profileId] || []
    return [...list]
  } catch {
    return [...(DEMO_NOTIFICATIONS[profileId] || [])]
  }
}

/** Local notifications + published admin announcements for this student. */
export function loadStudentInbox(student) {
  if (!student?.id) return []
  const local = loadNotifications(student.id)
  const fromAdmin = getAnnouncementsForStudent(student).map(announcementToNotification)
  const byId = new Map()
  ;[...fromAdmin, ...local].forEach((item) => {
    if (!item?.id || byId.has(item.id)) return
    byId.set(item.id, item)
  })
  return [...byId.values()].sort((a, b) =>
    String(b.date || '').localeCompare(String(a.date || '')),
  )
}

export function saveNotifications(profileId, notifications) {
  const all = readStorageMap(NOTIFICATIONS_STORAGE_KEY)
  all[profileId] = notifications
  writeStorageMap(NOTIFICATIONS_STORAGE_KEY, all)
}

export function markNotificationRead(profileId, notificationId) {
  const list = loadNotifications(profileId)
  const next = list.map((item) =>
    item.id === notificationId ? { ...item, read: true } : item,
  )
  saveNotifications(profileId, next)
  return next
}

export function markAllNotificationsRead(profileId) {
  const next = loadNotifications(profileId).map((item) => ({ ...item, read: true }))
  saveNotifications(profileId, next)
  return next
}

export function filterNotificationsBySettings(notifications, settings = {}) {
  return notifications.filter((item) => {
    const settingKey = NOTIFICATION_TYPE_SETTING[item.type]
    if (!settingKey) return true
    return settings[settingKey] !== false
  })
}

export function loadSettings(profileId) {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY)
    if (!raw) return { notifyFees: true, notifyAnnouncements: true, notifyComplaints: true }
    const parsed = JSON.parse(raw)
    return parsed?.[profileId] || {
      notifyFees: true,
      notifyAnnouncements: true,
      notifyComplaints: true,
    }
  } catch {
    return { notifyFees: true, notifyAnnouncements: true, notifyComplaints: true }
  }
}

export function saveSettings(profileId, settings) {
  let all = {}
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY)
    all = raw ? JSON.parse(raw) : {}
  } catch {
    all = {}
  }
  all[profileId] = settings
  localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(all))
}