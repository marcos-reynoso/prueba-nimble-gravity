import type { Candidate, Job } from '../types'
import { JobItem } from './JobItem'
import { StatusMessage } from './StatusMessage'

type Props = {
    jobs: Job[]
    jobsLoading: boolean
    jobsError: string | null
    candidate: Candidate | null
    candidateLoading: boolean
    candidateError: string | null
}

export function JobList({
    jobs,
    jobsLoading,
    jobsError,
    candidate,
    candidateLoading,
    candidateError,
}: Props) {
    if (jobsLoading) return <StatusMessage tone="info" message="Cargando posiciones..." />
    if (jobsError) return <StatusMessage tone="error" message={jobsError} />
    if (!jobs.length) return <StatusMessage tone="info" message="No hay posiciones disponibles." />

    return (
        <div style={{ display: 'grid', gap: 16 }}>
            {candidateError && <StatusMessage tone="error" message={candidateError} />}

            {jobs.map((job) => (
                <JobItem
                    key={job.id}
                    job={job}
                    candidate={candidate}
                    candidateLoading={candidateLoading}
                />
            ))}
        </div>
    )
}