import './App.css'
import { useCandidate } from './hooks/useCandidate'
import { useJobs } from './hooks/useJobs'
import { JobList } from './components/JobList'

function App() {
  const { candidate, loading: candidateLoading, error: candidateError } = useCandidate()
  const { jobs, loading: jobsLoading, error: jobsError } = useJobs()

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 24, textAlign: 'left' }}>
      <div style={{ display: 'grid', gap: 6, marginBottom: 16 }}>
        <h1 style={{ margin: 0 }}>Nimble Gravity — Job Apply</h1>

        <div style={{ color: '#475569' }}>
          {candidateLoading
            ? 'Cargando candidato...'
            : candidate
              ? `Candidato: ${candidate.firstName} ${candidate.lastName} (${candidate.email})`
              : 'Candidato no cargado'}
        </div>
      </div>

      <JobList
        jobs={jobs}
        jobsLoading={jobsLoading}
        jobsError={jobsError}
        candidate={candidate}
        candidateLoading={candidateLoading}
        candidateError={candidateError}
      />
    </div>
  )
}

export default App