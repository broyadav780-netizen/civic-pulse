import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ImagePlus, X } from 'lucide-react'
import { issuesApi } from '../services/issuesApi'
import Modal from '../components/Modal'
import { useAuth } from '../auth/AuthContext'

const categories = ['Road maintenance', 'Sanitation', 'Electrical', 'Water supply', 'Public safety']
const MAX_PHOTO_BYTES = 6 * 1024 * 1024

function loadImageFallback(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight, image, close: () => URL.revokeObjectURL(url) })
    image.onerror = () => { URL.revokeObjectURL(url); reject(new Error('This photo could not be opened. Choose another image.')) }
    image.src = url
  })
}

async function compressPhoto(file) {
  if (!file.type.startsWith('image/')) throw new Error('Choose a photo file.')
  if (file.size > MAX_PHOTO_BYTES) throw new Error('Choose a photo smaller than 6 MB.')

  const bitmap = globalThis.createImageBitmap
    ? await globalThis.createImageBitmap(file)
    : await loadImageFallback(file)
  try {
    const scale = Math.min(1, 1440 / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(bitmap.width * scale))
    canvas.height = Math.max(1, Math.round(bitmap.height * scale))
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Your browser could not process this photo.')
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/jpeg', 0.78)
  } finally {
    bitmap.close()
  }
}

export default function ReportIssue() {
  const navigate = useNavigate()
  const { citizen } = useAuth()
  const [form, setForm] = useState({ title: '', category: categories[0], description: '', location: '', image: '' })
  const [saving, setSaving] = useState(false)
  const [readingPhoto, setReadingPhoto] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(null)

  const update = (field, value) => setForm(current => ({ ...current, [field]: value }))

  const selectPhoto = async event => {
    const file = event.target.files?.[0]
    if (!file) return
    setError('')
    setReadingPhoto(true)
    try {
      update('image', await compressPhoto(file))
    } catch (photoError) {
      setError(photoError.message || 'That photo could not be processed.')
      event.target.value = ''
    } finally {
      setReadingPhoto(false)
      event.target.value = ''
    }
  }

  const submit = async event => {
    event.preventDefault()
    setError('')
    setSaving(true)
    try {
      setDone(await issuesApi.create(form, citizen))
    } catch (submitError) {
      setError(submitError.message || 'The report could not be saved. Try again.')
    } finally {
      setSaving(false)
    }
  }

  return <section className="form-page">
    <p className="kicker">CITIZEN REPORT</p>
    <h1>What needs attention?</h1>
    <p className="muted">Submitting as <strong>{citizen.name}</strong>. Your report is saved in this browser and visible to this account.</p>
    <form onSubmit={submit}>
      <label>Issue title
        <input required minLength="5" maxLength="100" name="title" value={form.title} onChange={event => update('title', event.target.value)} placeholder="e.g. Large pothole near bus stop" />
        <span className="field-hint">{form.title.length}/100 characters</span>
      </label>
      <label>Category
        <select name="category" value={form.category} onChange={event => update('category', event.target.value)}>{categories.map(category => <option key={category}>{category}</option>)}</select>
      </label>
      <label>Location
        <input required minLength="3" maxLength="160" name="location" value={form.location} onChange={event => update('location', event.target.value)} placeholder="Street, landmark, or area" />
      </label>
      <label>Description
        <textarea required minLength="20" maxLength="1200" name="description" value={form.description} onChange={event => update('description', event.target.value)} placeholder="Describe what is happening and how it affects people" rows="5" />
        <span className="field-hint">{form.description.length}/1,200 characters · Avoid including private information.</span>
      </label>
      <label>Photo <span className="muted">(optional, stored in this browser)</span>
        <span className="photo-picker"><ImagePlus size={18} aria-hidden="true"/><span>{readingPhoto ? 'Processing photo…' : form.image ? 'Choose a different photo' : 'Choose a photo'}</span><input type="file" accept="image/jpeg,image/png,image/webp" onChange={selectPhoto} disabled={readingPhoto || saving}/></span>
      </label>
      {form.image && <div className="photo-preview"><img src={form.image} alt="Selected report photo preview"/><button className="icon-button" type="button" aria-label="Remove selected photo" onClick={() => update('image', '')}><X size={17}/></button></div>}
      <p className="form-notice" role="note">This is a local demo: reports are stored on this device. They are not sent to a city service or reviewed by an AI model.</p>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button primary" disabled={saving || readingPhoto} type="submit">{saving ? 'Saving report…' : 'Save report'}</button>
    </form>
    {done && <Modal title="Report saved" onClose={() => navigate(`/reports/${done.id}`)}>
      <p>Report <strong>{done.id}</strong> is now in your local account. You can reopen it from My reports on this device.</p>
      <button className="button primary" onClick={() => navigate(`/reports/${done.id}`)}>Track report</button>
    </Modal>}
  </section>
}
