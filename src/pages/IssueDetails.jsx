import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, MapPin, Info } from 'lucide-react'
import { issuesApi } from '../services/issuesApi'
import { LoadingState, ErrorState } from '../components/States'
import { StatusBadge, PriorityBadge } from '../components/Badges'
import { useAuth } from '../auth/AuthContext'

export default function IssueDetails() {
  const { id } = useParams()
  const { citizen } = useAuth()
  const [issue, setIssue] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setIssue(null)
    setError('')
    issuesApi.getById(id, citizen)
      .then(value => { if (active) setIssue(value) })
      .catch(loadError => { if (active) setError(loadError.message) })
    return () => { active = false }
  }, [id, citizen])

  if (error) return <ErrorState message={error}/>
  if (!issue) return <LoadingState/>

  return <section className="detail-page">
    <Link className="back" to="/reports"><ArrowLeft size={18}/> Back to reports</Link>
    <div className="detail-head">
      <div><p className="eyebrow">{issue.id} · {issue.category}</p><h1>{issue.title}</h1><p className="location muted"><MapPin size={17}/>{issue.location}</p><div className="badges"><StatusBadge status={issue.status}/><PriorityBadge priority={issue.priority}/></div></div>
      {issue.image && <img src={issue.image} alt={`Photo for ${issue.title}`}/>}
    </div>
    <div className="detail-grid">
      <article className="card"><h2>About this report</h2><p>{issue.description}</p><div className="ai-card"><Info size={19}/><div><strong>Local demo report</strong><p>This report is stored in your browser. Its status and category have not been reviewed by a city team or AI model.</p></div></div></article>
      <article className="card"><h2>Progress</h2><ol className="timeline">{issue.timeline.map(([event, time], index) => <li key={`${event}-${time}`}><span className={index === issue.timeline.length - 1 ? 'active' : ''}/><div><strong>{event}</strong><p className="muted">{time}</p></div></li>)}</ol></article>
    </div>
  </section>
}
