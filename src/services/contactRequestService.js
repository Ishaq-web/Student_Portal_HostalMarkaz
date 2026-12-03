import {
  CONTACT_REQUESTS_STORAGE_KEY,
  CONTACT_REQUEST_CATEGORIES,
} from '../data/studentDemo'

function readMap() {
  try {
    const raw = localStorage.getItem(CONTACT_REQUESTS_STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

function writeMap(map) {
  localStorage.setItem(CONTACT_REQUESTS_STORAGE_KEY, JSON.stringify(map))
  window.dispatchEvent(new CustomEvent(`${CONTACT_REQUESTS_STORAGE_KEY}-updated`))
}

function todayIso() {
  return new Date().toISOString().slice(0, 10)
}

export function loadContactRequests(profileId) {
  if (!profileId) return []
  const list = readMap()[profileId]
  return Array.isArray(list) ? [...list] : []
}

export function saveContactRequests(profileId, requests) {
  if (!profileId) return
  const all = readMap()
  all[profileId] = requests.map((item) => ({ ...item, ownerId: profileId }))
  writeMap(all)
}

export function createContactRequest(profileId, payload, studentMeta = {}) {
  const subject = String(payload.subject || '').trim()
  const category = String(payload.category || '').trim()
  const message = String(payload.message || '').trim()

  const errors = {}
  if (!subject) errors.subject = 'Subject is required'
  if (!category || !CONTACT_REQUEST_CATEGORIES.includes(category)) {
    errors.category = 'Select a valid category'
  }
  if (!message) errors.message = 'Message is required'
  if (Object.keys(errors).length) return { ok: false, errors }

  const list = loadContactRequests(profileId)
  const request = {
    id: `req-${Date.now()}`,
    requestCode: `REQ-${String(list.length + 1).padStart(3, '0')}`,
    subject,
    category,
    message,
    attachmentName: payload.attachmentName || '',
    attachmentData: payload.attachmentData || '',
    status: 'Pending',
    adminReply: '',
    submittedAt: todayIso(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ownerId: profileId,
    studentId: studentMeta.studentId || '',
    studentName: studentMeta.studentName || '',
  }

  saveContactRequests(profileId, [request, ...list])
  return { ok: true, request }
}

export function getContactRequestById(profileId, requestId) {
  return loadContactRequests(profileId).find((item) => item.id === requestId) || null
}
