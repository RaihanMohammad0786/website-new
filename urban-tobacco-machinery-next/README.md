# Urban Tobacco Machinery — Next.js 14 App

## Run locally
```bash
npm i
npm run dev
# open http://localhost:3000/en
```

## Email (optional)
Create `.env.local` with:
```
SMTP_HOST=your.smtp.host
SMTP_PORT=587
SMTP_USER=your_user
SMTP_PASS=your_pass
SMTP_FROM=website@urbantobaccomachinery.com
CONTACT_TO=info@urbantobaccomachinery.com
```
If not set, submissions are accepted (202) and logged.

## Deploy (Vercel)
- Push to GitHub → Import to Vercel → Add env vars → Deploy.
