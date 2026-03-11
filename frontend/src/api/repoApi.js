const BASE_URL = '/api'

// ── Main analyze call ─────────────────────────────────────
export async function analyzeRepo(repoUrl) {
  const res = await fetch(`${BASE_URL}/analyze`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ repo_url: repoUrl }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.detail || `Request failed: ${res.status}`)
  }

  return res.json()
}

// ── Cache management ──────────────────────────────────────
export async function clearCache() {
  const res = await fetch(`${BASE_URL}/cache`, { method: 'DELETE' })
  return res.json()
}

export async function clearRepoCache(repoUrl) {
  const encoded = encodeURIComponent(repoUrl)
  const res = await fetch(`${BASE_URL}/cache/${encoded}`, { method: 'DELETE' })
  return res.json()
}