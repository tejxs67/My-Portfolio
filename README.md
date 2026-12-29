This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Visitor alerts

Alerts are disabled by default. Set `VISITOR_ALERTS_ENABLED=true` and configure
one or more destinations. On Vercel, set the variables for the Production
environment and redeploy. For local development, use `.env.local`. Keep all
credentials server-side.

| Destination | Environment variables |
| --- | --- |
| [Email via Resend](https://resend.com/docs/api-reference/emails/send-email) | `RESEND_API_KEY`, `VISITOR_ALERT_FROM` (an authorized sender), `VISITOR_ALERT_TO` |
| [Slack](https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks/) | `VISITOR_SLACK_WEBHOOK_URL` for the receiving channel |
| [Discord](https://docs.discord.com/developers/resources/webhook#execute-webhook) | `VISITOR_DISCORD_WEBHOOK_URL` for the receiving channel |
| [Telegram](https://core.telegram.org/bots/api#sendmessage) | `VISITOR_TELEGRAM_BOT_TOKEN` and `VISITOR_TELEGRAM_CHAT_ID` |

A visible visit triggers at most one successful alert per tab session when
browser session storage is available. Each alert contains a UTC timestamp,
estimated device type, OS and browser, approximate country when Vercel provides
it, and estimated connection class when the browser reports it. Connection class
describes observed performance and does not identify the carrier or Wi-Fi network.
The feature does not send names, raw IP addresses, exact locations or browsing
history. It honors Global Privacy Control and Do Not Track when signaled.

The endpoint limits delivery attempts per server instance. Use a platform rate
limit on `POST /api/visit` if you need a limit shared by all instances.
Visitor alerts require the Next.js server runtime (`npm run build` and
`npm start`, or a Vercel Next.js deployment).


### Telegram setup

1. Create a bot with [@BotFather](https://t.me/BotFather) and save its token as
   `VISITOR_TELEGRAM_BOT_TOKEN` in the hosting dashboard.
2. Open your bot's chat and press **Start**. For a private group, add the bot
   and send a command addressed to it, such as `/start@your_bot_username`.
3. Call [`getUpdates`](https://core.telegram.org/bots/api#getupdates) with a
   private API client. Copy `message.chat.id` from your message into
   `VISITOR_TELEGRAM_CHAT_ID`. Include the minus sign if present.
4. Set `VISITOR_ALERTS_ENABLED=true`, redeploy, and open the portfolio in a
   new browser session to check delivery.

Configure only the Telegram destination if you want alerts in Telegram alone.
