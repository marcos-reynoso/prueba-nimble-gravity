import type { ApplyToJobBody, ApplyToJobResponse, Candidate } from '../types'
import { getBaseUrl, http } from './http'

export async function getCandidateByEmail(email: string): Promise<Candidate> {
    const baseUrl = getBaseUrl()
    const url = new URL('/api/candidate/get-by-email', baseUrl)
    url.searchParams.set('email', email)
    return http<Candidate>(url.toString())
}

export async function applyToJob(body: ApplyToJobBody): Promise<ApplyToJobResponse> {
    const baseUrl = getBaseUrl()
    const url = new URL('/api/candidate/apply-to-job', baseUrl)
    return http<ApplyToJobResponse>(url.toString(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    })
}