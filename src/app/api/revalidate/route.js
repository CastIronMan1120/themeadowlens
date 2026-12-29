import { NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'

// Lightweight on-demand ISR revalidation endpoint called by Sanity Studio
// ("Save & Publish") so Admin updates appear on themeadowlens.com within ~1 second
// while preserving 100% Edge CDN ISR caching for all public visitors.
export async function POST(request) {
  try {
    const origin = request.headers.get('origin') || ''
    const host = request.headers.get('host') || ''
    const isSameOrigin =
      !origin ||
      origin.includes('themeadowlens.com') ||
      origin.includes('vercel.app') ||
      origin.includes('localhost') ||
      (host && origin.includes(host))

    if (!isSameOrigin) {
      return NextResponse.json({ ok: false, error: 'Forbidden origin' }, { status: 403 })
    }

    const body = await request.json().catch(() => ({}))
    const paths = Array.isArray(body?.paths) && body.paths.length > 0 ? body.paths : ['/']

    for (const p of paths.slice(0, 10)) {
      if (typeof p === 'string' && p.startsWith('/')) {
        revalidatePath(p, p === '/' ? 'layout' : 'page')
      }
    }

    return NextResponse.json({ ok: true, revalidated: paths, timestamp: Date.now() })
  } catch (err) {
    console.error('On-demand revalidate error:', err)
    return NextResponse.json({ ok: false, error: err?.message || 'Revalidate failed' }, { status: 500 })
  }
}
