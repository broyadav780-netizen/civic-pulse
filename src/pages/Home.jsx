import { Link } from 'react-router-dom'
import { ArrowRight, Camera, MapPinned, Sparkles } from 'lucide-react'
import sampleIssues from '../mock/issues.json'
import SampleIssueCard from '../components/SampleIssueCard'

export default function Home() {
  return <>
    <section className="hero">
      <div><p className="kicker">MAKE YOUR CITY BETTER</p><h1>See it. Report it.<br/><em>Fix it together.</em></h1><p>Describe a local issue, save it to your account on this device, and keep its details close at hand.</p><Link className="button primary" to="/report">Create a report <ArrowRight size={18}/></Link></div>
      <aside className="hero-panel"><Sparkles/><p>Clear issue routing</p><h3>Choose a category so your report is easy to understand and review.</h3></aside>
    </section>
    <section className="section"><h2>How CivicPulse works</h2><div className="steps">
      <article><Camera/><h3>1. Describe</h3><p>Add a clear description and an optional photo.</p></article>
      <article><MapPinned/><h3>2. Locate</h3><p>Add a street or landmark to identify the area.</p></article>
      <article><Sparkles/><h3>3. Track</h3><p>Reopen your saved report from this browser.</p></article>
    </div></section>
    <section className="sample-section"><div className="row sample-heading"><div><p className="kicker">SAMPLE DATA</p><h2>Example community issues</h2></div><Link to="/login">Try the reporting flow <ArrowRight size={16}/></Link></div><p className="muted sample-disclaimer">These examples demonstrate the interface. Their statuses are illustrative and do not come from a city service.</p><div className="issues-grid">{sampleIssues.map(issue => <SampleIssueCard key={issue.id} issue={issue}/>)}</div></section>
  </>
}
