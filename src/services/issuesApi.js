const storageKey = 'civicpulse:reports:v1'
const updatedEvent = 'civicpulse:reports-updated'
const allowedCategories = new Set([
  'Road maintenance',
  'Sanitation',
  'Electrical',
  'Water supply',
  'Public safety',
])

function readReports() {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) || '[]')
    return Array.isArray(value) ? value.filter(item => item
      && typeof item.id === 'string'
      && typeof item.reporterId === 'string'
      && typeof item.createdAtISO === 'string'
      && Array.isArray(item.timeline)) : []
  } catch {
    return []
  }
}

function saveReports(reports) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(reports))
    window.dispatchEvent(new Event(updatedEvent))
  } catch {
    throw new Error('This browser could not save the report. Free up browser storage and try again.')
  }
}

function ownerId(citizen) {
  if (!citizen?.id) throw new Error('Sign in again before viewing or submitting reports.')
  return String(citizen.id)
}

function validate(payload) {
  const title = String(payload.title || '').trim()
  const category = String(payload.category || '')
  const location = String(payload.location || '').trim()
  const description = String(payload.description || '').trim()
  const image = String(payload.image || '')

  if (title.length < 5 || title.length > 100) throw new Error('Use a report title between 5 and 100 characters.')
  if (!allowedCategories.has(category)) throw new Error('Choose one of the available report categories.')
  if (location.length < 3 || location.length > 160) throw new Error('Use a location between 3 and 160 characters.')
  if (description.length < 20 || description.length > 1200) throw new Error('Describe the issue in 20 to 1,200 characters.')
  if (image && !/^data:image\/(jpeg|png|webp);base64,/i.test(image) && !/^https:\/\//i.test(image)) {
    throw new Error('The image must be an uploaded photo or a secure HTTPS image link.')
  }

  return { title, category, location, description, image }
}

function formatCreatedAt(value) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value))
}

function makeId() {
  const suffix = globalThis.crypto?.randomUUID?.().slice(0, 8).toUpperCase()
    || Math.random().toString(36).slice(2, 10).toUpperCase()
  return `CP-${new Date().getFullYear()}-${suffix}`
}

// Demo repository boundary: reports persist locally and are scoped to the signed-in browser identity.
// Swap this adapter for authenticated API calls when a durable backend is available.
export const issuesApi = {
  async list(citizen) {
    const id = ownerId(citizen)
    return readReports()
      .filter(issue => issue.reporterId === id)
      .sort((a, b) => b.createdAtISO.localeCompare(a.createdAtISO))
  },

  async getById(id, citizen) {
    const issue = readReports().find(item => item.id === id && item.reporterId === ownerId(citizen))
    if (!issue) throw new Error('That report was not found in your account.')
    return issue
  },

  async create(payload, citizen) {
    const data = validate(payload)
    const reporterId = ownerId(citizen)
    const createdAtISO = new Date().toISOString()
    const issue = {
      ...data,
      id: makeId(),
      reporterId,
      status: 'Reported',
      priority: 'Unassigned',
      createdAtISO,
      createdAt: formatCreatedAt(createdAtISO),
      similarReports: 0,
      timeline: [['Submitted', formatCreatedAt(createdAtISO)]],
    }
    saveReports([issue, ...readReports()])
    return issue
  },
}

export const issuesUpdatedEvent = updatedEvent
