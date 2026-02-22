import { useEffect, useState } from 'react'
import type { Job } from '../types'
import { getJobList } from '../api/jobs'

export function useJobs() {
    const [jobs, setJobs] = useState<Job[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        let alive = true

        async function run() {
            setLoading(true)
            setError(null)
            try {
                const data = await getJobList()
                if (!alive) return
                setJobs(data)
            } catch (e) {
                if (!alive) return
                setError(e instanceof Error ? e.message : String(e))
                setJobs([])
            } finally {
                if (!alive) {
                    setLoading(false)
                }
            }
        }

        run()
        return () => {
            alive = false
        }
    }, [])

    return { jobs, loading, error }
}