type Props = {
    tone: 'error' | 'success' | 'info'
    message: string
}

export function StatusMessage({ tone, message }: Props) {
    const style: React.CSSProperties =
        tone === 'error'
            ? { color: '#b91c1c' }
            : tone === 'success'
                ? { color: '#15803d' }
                : { color: '#334155' }

    return <div style={{ marginTop: 8, ...style }}>{message}</div>
}