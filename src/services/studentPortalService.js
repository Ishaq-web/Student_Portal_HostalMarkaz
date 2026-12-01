import {
  COMPLAINTS_STORAGE_KEY,
  DEMO_COMPLAINTS,
  DEMO_NOTIFICATIONS,
  DEMO_PAYMENTS,
  SETTINGS_STORAGE_KEY,
} from '../data/studentDemo'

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

export function getPaymentsForStudent(profileId) {
  return DEMO_PAYMENTS[profileId] || []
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
  return [...(DEMO_NOTIFICATIONS[profileId] || [])]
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
