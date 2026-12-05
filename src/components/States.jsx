export function LoadingState(){return <div className="state"><div className="spinner"/><p>Loading your reports…</p></div>}
export function ErrorState({message}){return <div className="state" role="alert"><h2>Something went wrong</h2><p>{message}</p></div>}
