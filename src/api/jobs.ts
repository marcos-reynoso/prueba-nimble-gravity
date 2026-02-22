import type { Job } from '../types'
import { getBaseUrl, http } from './http'

export async function getJobList(): Promise<Job[]> {
    const baseUrl = getBaseUrl()
    const url = new URL('/api/jobs/get-list', baseUrl)
    return http<Job[]>(url.toString())
}