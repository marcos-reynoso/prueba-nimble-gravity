type JsonValue = unknown

async function readErrorBody(res: Response): Promise<string> {
    const contentType = res.headers.get('content-type') ?? ''
    try {
        if (contentType.includes('application/json')) {
            const data = (await res.json()) as JsonValue
            return typeof data === 'string' ? data : JSON.stringify(data)
        }
        return await res.text()
    } catch {
        return `${res.status} ${res.statusText}`
    }
}

export async function http<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
    const res = await fetch(input, init)

    if (!res.ok) {
        const details = await readErrorBody(res)
        throw new Error(details || `${res.status} ${res.statusText}`)
    }

    const contentType = res.headers.get('content-type') ?? ''
    if (contentType.includes('application/json')) {
        return (await res.json()) as T
    }

    return (await res.text()) as T
}

export function getBaseUrl(): string {
    const baseUrl = import.meta.env.VITE_API_BASE_URL as string | undefined
    if (!baseUrl) throw new Error('Missing VITE_API_BASE_URL')
    return baseUrl
}

export function getCandidateEmail(): string {
    const email = import.meta.env.VITE_CANDIDATE_EMAIL as string | undefined
    if (!email) throw new Error('Missing VITE_CANDIDATE_EMAIL')
    return email
}