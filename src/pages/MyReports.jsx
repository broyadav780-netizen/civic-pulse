import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ClipboardList } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import IssueCard from '../components/IssueCard'
import { ErrorState, LoadingState } from '../components/States'
import { issuesApi, issuesUpdatedEvent } from '../services/issuesApi'

export default function MyReports() {
  const { citizen } = useAuth()
  const [issues, setIssues] = useState(null)
  const [error, setError] = useState('')

  const refresh = useCallback(() => {
    setError('')
    issuesApi.list(citizen).then(setIssues).catch(loadError => setError(loadError.message))
  }, [citizen])

  useEffect(() => {
    refresh()
    window.addEventListener(issuesUpdatedEvent, refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener(issuesUpdatedEvent, refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [refresh])

  if (error) return <ErrorState message={error}/>
  if (!issues) return <LoadingState/>

  return <section className="reports-page">
    <div className="row heading"><div><p className="kicker">PRIVATE TO THIS BROWSER</p><h1>My reports</h1></div><span className="count">{issues.length} {issues.length === 1 ? 'report' : 'reports'}</span></div>
    {issues.length ? <div className="issues-grid">{issues.map(issue => <IssueCard key={issue.id} issue={issue}/>)}</div> : <div className="empty-state">
      <span className="empty-icon"><ClipboardList size={25}/></span>
      <h2>Your report list is ready</h2>
      <p>Reports you create from this browser will appear here. The sample issues on the home page are examples, not your submissions.</p>
      <Link className="button primary" to="/report">Create a report <ArrowRight size={17}/></Link>
    </div>}
  </section>
}
