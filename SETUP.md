# Setup Instructions

## Prerequisites

1. **Node.js 18+** - [Download here](https://nodejs.org/)
2. **PostgreSQL** - [Download here](https://www.postgresql.org/download/) or use a cloud service like [Supabase](https://supabase.com/) or [Railway](https://railway.app/)
3. **Email Service** - SMTP credentials or use a service like [SendGrid](https://sendgrid.com/) or [Mailgun](https://www.mailgun.com/)

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` with your configuration:
   - Database URL (PostgreSQL)
   - Email/SMTP settings
   - App URL

3. **Set up the database:**
   ```bash
   # Generate Prisma client
   npx prisma generate
   
   # Run migrations
   npx prisma migrate dev --name init
   
   # (Optional) Seed initial data
   npm run db:seed
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Configuration

### Email Setup

#### Option 1: Gmail SMTP
1. Enable 2-factor authentication on your Google account
2. Generate an App Password: [Google App Passwords](https://myaccount.google.com/apppasswords)
3. Use these settings in `.env`:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   ```

#### Option 2: SendGrid
1. Sign up for SendGrid
2. Create an API key
3. Use these settings:
   ```
   SMTP_HOST=smtp.sendgrid.net
   SMTP_PORT=587
   SMTP_USER=apikey
   SMTP_PASS=your-sendgrid-api-key
   ```

### Google Sheets Integration (Optional)

1. Create a Google Cloud Project
2. Enable Google Sheets API
3. Create OAuth 2.0 credentials
4. Add credentials to `.env`:
   ```
   GOOGLE_CLIENT_ID=your-client-id
   GOOGLE_CLIENT_SECRET=your-client-secret
   GOOGLE_SHEETS_ID=your-spreadsheet-id
   ```

### Slack Integration (Optional)

1. Create a Slack app: [api.slack.com/apps](https://api.slack.com/apps)
2. Add bot token scopes: `chat:write`, `users:read`
3. Install app to workspace
4. Add to `.env`:
   ```
   SLACK_BOT_TOKEN=xoxb-your-token
   SLACK_CHANNEL_ID=your-channel-id
   ```

## Database Management

- **View database:** `npm run db:studio` (opens Prisma Studio)
- **Create migration:** `npm run db:migrate`
- **Reset database:** `npx prisma migrate reset`

## Production Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Set up PostgreSQL database (Vercel Postgres or external)
5. Deploy!

### Other Platforms

The app can be deployed to any Node.js hosting platform:
- Railway
- Render
- Heroku
- AWS
- DigitalOcean

## Scheduled Jobs

For production, you'll need to set up cron jobs for:
- Sending reminders
- Generating weekly summaries

Options:
1. **Vercel Cron Jobs** - Add to `vercel.json`
2. **Separate worker process** - Use a service like [Inngest](https://www.inngest.com/) or [Trigger.dev](https://trigger.dev/)
3. **External cron service** - Use [cron-job.org](https://cron-job.org/) to call your API endpoints

## Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check DATABASE_URL format: `postgresql://user:password@host:port/database`
- Ensure database exists

### Email Not Sending
- Verify SMTP credentials
- Check spam folder
- Test with a simple email service first (Gmail)

### Prisma Issues
- Run `npx prisma generate` after schema changes
- Clear `.next` folder: `rm -rf .next`

## Next Steps

1. Configure your team members (via Google Sheets or manually)
2. Set up reminder schedules
3. Test the submission flow
4. Configure weekly summary recipients
5. Enable integrations (Slack, Google Chat) as needed

