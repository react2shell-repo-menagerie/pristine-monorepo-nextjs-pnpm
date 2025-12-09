import { getGreeting } from '@workspace/shared'

export default function Home() {
  const greeting = getGreeting()

  return (
    <main style={{ padding: '2rem' }}>
      <h1>{greeting}</h1>
      <p>This is a test application for verifying the React2Shell vulnerability in a pnpm monorepo.</p>

      <div style={{ marginTop: '2rem' }}>
        <h2>Test Commands:</h2>
        <ul>
          <li><code>pnpm test</code> - Check for vulnerabilities</li>
          <li><code>pnpm run fix</code> - Apply security patches</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h3>Workspace Structure:</h3>
        <ul>
          <li><strong>@workspace/web</strong> - Next.js application (this app)</li>
          <li><strong>@workspace/shared</strong> - Shared utility library</li>
        </ul>
      </div>
    </main>
  )
}
