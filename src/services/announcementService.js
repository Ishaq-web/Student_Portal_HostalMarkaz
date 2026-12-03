/** Reads admin announcements from the shared same-origin localStorage key. */

export const ANNOUNCEMENTS_STORAGE_KEY = 'hostel-markaz-admin-announcements'
export const ROOMS_STORAGE_KEY = 'hostel-markaz-admin-rooms'
export const ANNOUNCEMENTS_EVENT = `${ANNOUNCEMENTS_STORAGE_KEY}-updated`

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function loadRooms() {
  const parsed = readJson(ROOMS_STORAGE_KEY, [])
  return Array.isArray(parsed) ? parsed : []
}

function isExpired(announcement, now = new Date()) {
  if (!announcement?.expiryDate) return false
  const expiry = new Date(announcement.expiryDate)
  if (Number.isNaN(expiry.getTime())) return false
  expiry.setHours(23, 59, 59, 999)
  return now > expiry
}

function resolveFloor(student, rooms = []) {
  if (!student) return ''
  if (student.floor || student.roomFloor) return student.floor || student.roomFloor
  const room = rooms.find((item) => item.number === student.roomNumber)
  return room?.floor || ''
}

function matchesStudent(item, student, rooms = []) {
  if (!student) return item.targetAudience === 'All Students'

  switch (item.targetAudience) {
    case 'All Students':
      return true
    case 'Specific Student':
      return (
        item.specificStudentId === student.id ||
        (item.selectedStudentIds || []).includes(student.id)
      )
    case 'Selected Students':
      return (item.selectedStudentIds || []).includes(student.id)
    case 'Specific Room':
      return item.targetRoom && item.targetRoom === student.roomNumber
    case 'Specific Floor':
      return Boolean(item.targetFloor) && item.targetFloor === resolveFloor(student, rooms)
    default:
      return false
  }
}

export function loadAdminAnnouncements() {
  const parsed = readJson(ANNOUNCEMENTS_STORAGE_KEY, [])
  return Array.isArray(parsed) ? parsed : []
}

/**
 * Published, non-expired announcements visible to this logged-in student.
 */
export function getAnnouncementsForStudent(student) {
  if (!student?.id) return []
  const rooms = loadRooms()
  const now = new Date()
  now.setHours(0, 0, 0, 0)

  return loadAdminAnnouncements()
    .filter((item) => {
      if (item.status !== 'Published') return false
      if (isExpired(item, new Date())) return false

      const publish = item.publishDate ? new Date(item.publishDate) : null
      if (publish && !Number.isNaN(publish.getTime())) {
        publish.setHours(0, 0, 0, 0)
        if (publish > now) return false
      }

      return matchesStudent(item, student, rooms)
    })
    .sort((a, b) => String(b.publishDate || '').localeCompare(String(a.publishDate || '')))
}

export function announcementToNotification(item) {
  return {
    id: `announcement-${item.id}`,
    title: item.title,
    message: item.message,
    type: 'announcement',
    date: item.publishDate || item.createdAt || '',
    read: false,
    priority: item.priority || 'Normal',
    category: item.category || 'General Announcement',
    announcementCode: item.announcementCode || '',
    source: 'admin-announcement',
  }
}
