import { useMemo, useState } from 'react'
import type { Candidate, Job } from '../types'
import { applyToJob } from '../api/candidate'
import { StatusMessage } from './StatusMessage'

type Props = {
    job: Job
    candidate: Candidate | null
    candidateLoading: boolean
}

export function JobItem({ job, candidate, candidateLoading }: Props) {
    const [repoUrl, setRepoUrl] = useState('')
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [ok, setOk] = useState(false)

    const canSubmit = useMemo(() => {
        if (candidateLoading) return false
        if (!candidate) return false
        if (!repoUrl.trim()) return false
        return !submitting
    }, [candidateLoading, candidate, repoUrl, submitting])

    async function onSubmit() {
        setError(null)
        setOk(false)

        const url = repoUrl.trim()
        if (!url) {
            setError('Ingresá la URL del repo.')
            return
        }
        if (!url.startsWith('https://github.com/')) {
            setError('La URL debería empezar con https://github.com/')
            return
        }
        if (!candidate) {
            setError('Todavía no se cargaron tus datos de candidato.')
            return
        }

        setSubmitting(true)
        try {
            const res = await applyToJob({
                uuid: candidate.uuid,
                candidateId: candidate.candidateId,
                applicationId: candidate.applicationId,
                jobId: job.id,
                repoUrl: url,
            })
            if (!res.ok) {
                setError('La API respondió ok:false')
                return
            }
            setOk(true)
        } catch (e) {
            setError(e instanceof Error ? e.message : String(e))
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div
            style={{
                border: '1px solid #e2e8f0',
                borderRadius: 12,
                padding: 16,
                display: 'grid',
                gap: 12,
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'baseline' }}>
                <div style={{ fontWeight: 700 }}>{job.title}</div>
                <div style={{ color: '#64748b', fontSize: 12 }}>ID: {job.id}</div>
            </div>

            <label style={{ display: 'grid', gap: 6, textAlign: 'left' }}>
                <div style={{ fontSize: 12, color: '#334155' }}>Repo URL</div>
                <input
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    placeholder="https://github.com/tu-usuario/tu-repo"
                    style={{ padding: 10, borderRadius: 10, border: '1px solid #cbd5e1' }}
                />
            </label>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                    onClick={onSubmit}
                    disabled={!canSubmit}
                    style={{
                        padding: '10px 14px',
                        borderRadius: 10,
                        border: '1px solid #0f172a',
                        background: canSubmit ? '#0f172a' : '#94a3b8',
                        color: 'white',
                        cursor: canSubmit ? 'pointer' : 'not-allowed',
                    }}
                >
                    {submitting ? 'Submitting...' : 'Submit'}
                </button>
            </div>

            {error && <StatusMessage tone="error" message={error} />}
            {ok && <StatusMessage tone="success" message="Postulación enviada correctamente." />}
        </div>
    )
}