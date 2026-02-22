import { useEffect, useState } from 'react'
import type { Candidate } from '../types'
import { getCandidateByEmail } from '../api/candidate'
import { getCandidateEmail } from '../api/http'

export function useCandidate() {
    const [candidate, setCandidate] = useState<Candidate | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        let alive = true

        async function run() {
            setLoading(true)
            setError(null)
            try {
                const email = getCandidateEmail()
                const data = await getCandidateByEmail(email)
                if (!alive) return
                setCandidate(data)
            } catch (e) {
                if (!alive) return
                setError(e instanceof Error ? e.message : String(e))
                setCandidate(null)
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

    return { candidate, loading, error }
}