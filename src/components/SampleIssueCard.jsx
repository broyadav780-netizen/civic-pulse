import { MapPin } from 'lucide-react'
import { PriorityBadge, StatusBadge } from './Badges'

export default function SampleIssueCard({ issue }) {
  return <article className="card issue-card sample-issue-card">
    {issue.image && <img src={issue.image} alt={`Example photo for ${issue.title}`} loading="lazy"/>}
    <div className="issue-content">
      <p className="eyebrow">EXAMPLE · {issue.category}</p>
      <h3>{issue.title}</h3>
      <p className="muted location"><MapPin size={15}/>{issue.location}</p>
      <div className="badges"><StatusBadge status={issue.status}/><PriorityBadge priority={issue.priority}/></div>
    </div>
  </article>
}
