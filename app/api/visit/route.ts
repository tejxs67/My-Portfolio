const networks = new Set(['slow-2g', '2g', '3g', '4g'])
const maxAlertsPerMinute = 12
let windowEnds = 0
let alertsInWindow = 0

function deviceDetails(agent: string) {
  const browser = /Edg(?:A|iOS)?\//i.test(agent)
    ? 'Edge'
    : /OPR\/|Opera/i.test(agent)
      ? 'Opera'
      : /Firefox\/|FxiOS\//i.test(agent)
        ? 'Firefox'
        : /Chrome\/|CriOS\//i.test(agent)
          ? 'Chrome'
          : /Safari\//i.test(agent)
            ? 'Safari'
            : 'Unknown'
  const os = /Android/i.test(agent)
    ? 'Android'
    : /iPhone|iPad|iPod/i.test(agent)
      ? 'iOS'
      : /Windows/i.test(agent)
        ? 'Windows'
        : /Macintosh|Mac OS/i.test(agent)
          ? 'macOS'
          : /CrOS/i.test(agent)
            ? 'ChromeOS'
            : /Linux/i.test(agent)
              ? 'Linux'
              : 'Unknown'
  const device =
    /iPad|Tablet/i.test(agent) || (os === 'Android' && !/Mobile/i.test(agent))
      ? 'Tablet'
      : /Mobile|iPhone|iPod/i.test(agent)
        ? 'Phone'
        : os === 'Unknown'
          ? 'Unknown'
          : 'Desktop'
  return { browser, os, device }
}

type Destination = { name: string; url: string; body: object; token?: string }

function destinations(message: string): Destination[] {
  const {
    RESEND_API_KEY,
    VISITOR_ALERT_FROM,
    VISITOR_ALERT_TO,
    VISITOR_SLACK_WEBHOOK_URL,
    VISITOR_DISCORD_WEBHOOK_URL,
    VISITOR_TELEGRAM_BOT_TOKEN,
    VISITOR_TELEGRAM_CHAT_ID,
  } = process.env
  const targets: Destination[] = []
  if (RESEND_API_KEY && VISITOR_ALERT_FROM && VISITOR_ALERT_TO) {
    targets.push({
      name: 'Resend',
      url: 'https://api.resend.com/emails',
      token: RESEND_API_KEY,
      body: {
        from: VISITOR_ALERT_FROM,
        to: [VISITOR_ALERT_TO],
        subject: 'Portfolio visit',
        text: message,
      },
    })
  }
  if (
    VISITOR_SLACK_WEBHOOK_URL &&
    /^https:\/\/hooks\.slack\.com\/services\/[\w/-]+$/.test(
      VISITOR_SLACK_WEBHOOK_URL,
    )
  ) {
    targets.push({
      name: 'Slack',
      url: VISITOR_SLACK_WEBHOOK_URL,
      body: { text: message, mrkdwn: false },
    })
  }
  if (
    VISITOR_DISCORD_WEBHOOK_URL &&
    /^https:\/\/discord\.com\/api\/webhooks\/\d+\/[\w-]+$/.test(
      VISITOR_DISCORD_WEBHOOK_URL,
    )
  ) {
    targets.push({
      name: 'Discord',
      url: VISITOR_DISCORD_WEBHOOK_URL,
      body: { content: message, allowed_mentions: { parse: [] } },
    })
  }
  if (
    VISITOR_TELEGRAM_BOT_TOKEN &&
    /^\d+:[A-Za-z0-9_-]+$/.test(VISITOR_TELEGRAM_BOT_TOKEN) &&
    VISITOR_TELEGRAM_CHAT_ID &&
    /^-?\d+$/.test(VISITOR_TELEGRAM_CHAT_ID)
  ) {
    targets.push({
      name: 'Telegram',
      url:
        'https://api.telegram.org/bot' +
        VISITOR_TELEGRAM_BOT_TOKEN +
        '/sendMessage',
      body: { chat_id: VISITOR_TELEGRAM_CHAT_ID, text: message },
    })
  }
  return targets
}

export async function POST(request: Request) {
  if (process.env.VISITOR_ALERTS_ENABLED !== 'true')
    return new Response(null, { status: 204 })
  const { headers } = request
  const origin = headers.get('origin')
  const site = headers.get('sec-fetch-site')
  // Browser fetch metadata stays same-origin even when the hosting proxy rewrites the request URL.
  if (site ? site !== 'same-origin' : origin !== new URL(request.url).origin) {
    return new Response(null, { status: 403 })
  }
  const agent = headers.get('user-agent') ?? ''
  if (
    headers.get('sec-gpc') === '1' ||
    headers.get('dnt') === '1' ||
    !agent ||
    /bot|crawler|spider|preview|headless/i.test(agent)
  ) {
    return new Response(null, { status: 204 })
  }

  const payload = await request.json().catch(() => null)
  const connection = payload?.connection
  const country =
    process.env.VERCEL === '1' ? headers.get('x-vercel-ip-country') : null
  const { browser, os, device } = deviceDetails(agent)
  const message = [
    'Portfolio visit',
    'Time (UTC): ' + new Date().toISOString(),
    'Device: ' + device,
    'OS: ' + os,
    'Browser: ' + browser,
    country && /^[A-Z]{2}$/.test(country)
      ? 'Approximate country: ' + country
      : '',
    typeof connection === 'string' && networks.has(connection)
      ? 'Estimated connection class: ' + connection
      : '',
  ]
    .filter(Boolean)
    .join('\n')

  const targets = destinations(message)
  if (!targets.length) return new Response(null, { status: 204 })

  const now = Date.now()
  if (now >= windowEnds) {
    windowEnds = now + 60_000
    alertsInWindow = 0
  }
  if (alertsInWindow >= maxAlertsPerMinute)
    return new Response(null, { status: 429 })
  alertsInWindow += 1

  const results = await Promise.all(
    targets.map(async ({ name, url, body, token }) => {
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: 'Bearer ' + token }),
          },
          body: JSON.stringify(body),
          redirect: 'error',
          signal: AbortSignal.timeout(5000),
        })
        if (response.ok) return true
        console.warn('Visitor alert delivery failed', name, response.status)
      } catch {
        console.warn('Visitor alert delivery failed', name)
      }
      return false
    }),
  )

  if (results.some(Boolean)) return new Response(null, { status: 204 })
  return Response.json({ error: 'Alert delivery failed' }, { status: 502 })
}
