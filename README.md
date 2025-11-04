# Team Snippets

A scalable, async progress reporting system for managers leading distributed teams. Collect weekly progress reports from team members, automate reminders, and generate actionable insights—all with zero manual overhead.

## Problem Statement

Managing a growing team (>7 members) requires consistent visibility into what everyone is working on, but traditional standups and check-ins don't scale well with:
- Distributed/remote teams across time zones
- Async work patterns
- Managers with wide spans of control
- Need for historical tracking and pattern recognition

**Team Snippets** solves this by providing an automated, configurable system that:
- Collects structured progress updates asynchronously
- Sends intelligent reminders via email, Slack, or Google Chat
- Generates beautiful weekly summaries for managers
- Tracks engagement metrics and identifies patterns
- Scales from small teams to entire companies

## Key Features

### 1. **Submission Interface**
Team members submit weekly snippets with four key sections:
- **What I planned to get done** - Intentions and goals
- **What I got done** - Accomplishments and completed work
- **What I need help with** - Blockers and support requests
- **Anything else** - Additional context, updates, or notes

### 2. **Automated Reminders**
- Configurable email, Slack, and Google Chat notifications
- Customizable reminder schedule (e.g., Friday 2pm, Monday 9am)
- Direct links to submission interface in all reminders
- Support for multiple reminder cadences before deadline

### 3. **Persistent Database**
- Complete historical record of all snippet submissions
- Timestamps and version tracking
- Searchable archive for managers
- Data retention and export capabilities

### 4. **Weekly Summary Reports**
- Automated email summaries sent Monday after deadline
- Beautifully formatted HTML reports with:
  - All team member submissions organized by person
  - Date stamps and submission timestamps
  - Highlighted missing submissions
  - Quick scan format for busy managers

### 5. **Team Management Integration**
- **Google Groups** integration - automatically sync team membership
- **Google Sheets** integration - manage team roster via spreadsheet
- No code changes needed to add/remove team members
- Support for dynamic team expansion and contraction

### 6. **Analytics & Insights**
Weekly data summaries including:
- **Engagement metrics** - submission rates, on-time percentages
- **Content analysis** - word counts, common themes
- **Pattern recognition** - repeated help requests, accomplishment trends
- **Visualizations** - engagement charts, topic clouds
- **Highlight extraction** - key accomplishments and blockers

### 7. **Full Configuration**
- Pause/resume system for holidays or busy periods
- Customizable deadlines and time zones
- Email template customization
- Integration settings (Slack, Google Chat, Google Groups)
- Notification preferences per team member

### 8. **Enterprise Ready**
- Mobile-friendly, responsive UI
- App Store ready (future mobile app support)
- Scalable architecture for company-wide deployment
- Multi-team support with role-based access
- SSO integration ready

## Tech Stack

- **Frontend**: Next.js 14+ (React), TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **Database**: PostgreSQL (via Prisma ORM)
- **Email**: Nodemailer with HTML templates
- **Scheduling**: node-cron for automated tasks
- **Integrations**: 
  - Google Sheets API
  - Google Groups API
  - Slack Webhooks
  - Google Chat API

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- Google Cloud Project (for Sheets/Groups integration)
- Email service (SMTP) or service like SendGrid/Mailgun
- (Optional) Slack workspace for Slack integration

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd team-snippets

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Set up database
npx prisma migrate dev
npx prisma generate

# Run development server
npm run dev
```

### Configuration

1. **Database**: Configure PostgreSQL connection in `.env`
2. **Email**: Set up SMTP credentials or email service API key
3. **Team Management**: Connect Google Sheets or Google Group
4. **Integrations**: Configure Slack/Google Chat webhooks
5. **Scheduling**: Set deadline day/time and reminder schedule

## Architecture

```
team-snippets/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/
│   │   ├── api/               # API routes
│   │   │   ├── snippets/      # Submission endpoints
│   │   │   ├── reminders/     # Reminder management
│   │   │   ├── summaries/     # Summary generation
│   │   │   └── analytics/     # Analytics endpoints
│   │   ├── submit/            # Submission form page
│   │   ├── dashboard/         # Manager dashboard
│   │   └── admin/             # Admin configuration
│   ├── components/            # React components
│   ├── lib/                   # Utilities and services
│   │   ├── db.ts              # Database client
│   │   ├── email.ts           # Email service
│   │   ├── integrations/      # Google Sheets, Slack, etc.
│   │   └── cron/              # Scheduled jobs
│   └── types/                 # TypeScript types
├── public/                    # Static assets
└── templates/                 # Email templates
```

## Use Cases

### For Managers
- **Span of Control**: Manage 10+ direct reports without constant check-ins
- **Async Leadership**: Get visibility without disrupting deep work
- **Pattern Recognition**: Identify team-wide blockers or recurring issues
- **Historical Tracking**: Track progress over time and in performance reviews

### For Teams
- **Flexible Timing**: Submit updates when it works for your schedule
- **Structured Thinking**: Reflect on planned vs. actual work
- **Visible Help Requests**: Get support faster by making needs clear
- **Async Communication**: Reduce meeting fatigue

### For Organizations
- **Scalability**: Deploy across entire company or department
- **Consistency**: Standardized reporting format across teams
- **Data-Driven**: Insights into team engagement and productivity
- **Culture**: Foster async-first, documentation-friendly culture

## Roadmap

- [ ] MVP with Google Forms/Sheets integration
- [ ] Full Next.js app with database
- [ ] Email reminders and summaries
- [ ] Google Groups/Sheets team sync
- [ ] Slack/Google Chat integration
- [ ] Analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Multi-team support
- [ ] SSO integration
- [ ] Advanced AI-powered insights

## Contributing

Contributions welcome! This is a tool built by managers for managers. Ideas for improvements, bug reports, and pull requests are all appreciated.

## License

MIT License - feel free to use this for your team or organization.

## Support

For issues, feature requests, or questions, please open an issue on GitHub.

---

**Built for managers who believe in async work, clear communication, and scalable team leadership.**

