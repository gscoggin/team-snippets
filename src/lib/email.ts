import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

export interface EmailOptions {
  to: string | string[]
  subject: string
  html: string
  text?: string
}

export async function sendEmail(options: EmailOptions) {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || process.env.SMTP_USER,
      to: Array.isArray(options.to) ? options.to.join(', ') : options.to,
      subject: options.subject,
      html: options.html,
      text: options.text || options.html.replace(/<[^>]*>/g, ''),
    })

    console.log('Email sent:', info.messageId)
    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error('Error sending email:', error)
    return { success: false, error }
  }
}

export function generateReminderEmail(teamMemberName: string, submissionUrl: string) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .button { display: inline-block; padding: 12px 24px; background-color: #0284c7; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <h2>Weekly Snippet Reminder</h2>
        <p>Hi ${teamMemberName},</p>
        <p>This is a friendly reminder to submit your weekly snippet. Please share:</p>
        <ul>
          <li>What you planned to get done</li>
          <li>What you got done</li>
          <li>What you need help with</li>
          <li>Anything else</li>
        </ul>
        <a href="${submissionUrl}" class="button">Submit Your Snippet</a>
        <p>Thank you!</p>
        <div class="footer">
          <p>This is an automated reminder from Team Snippets.</p>
        </div>
      </div>
    </body>
    </html>
  `
}

export function generateWeeklySummaryEmail(summary: any) {
  const { weekStartDate, snippets, missingSubmissions, totalSubmissions, totalMembers } = summary
  
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  let html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 800px; margin: 0 auto; padding: 20px; }
        .header { background-color: #0284c7; color: white; padding: 20px; border-radius: 5px 5px 0 0; }
        .content { background-color: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; }
        .snippet { background-color: white; padding: 20px; margin: 15px 0; border-left: 4px solid #0284c7; border-radius: 4px; }
        .snippet h3 { margin-top: 0; color: #0284c7; }
        .snippet-section { margin: 15px 0; }
        .snippet-section h4 { color: #374151; margin-bottom: 5px; }
        .missing { background-color: #fef2f2; border-left-color: #ef4444; }
        .stats { display: flex; justify-content: space-around; margin: 20px 0; padding: 15px; background-color: white; border-radius: 5px; }
        .stat { text-align: center; }
        .stat-value { font-size: 24px; font-weight: bold; color: #0284c7; }
        .stat-label { font-size: 12px; color: #6b7280; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Weekly Snippets Summary</h1>
          <p>Week of ${formatDate(weekStartDate)}</p>
        </div>
        <div class="content">
          <div class="stats">
            <div class="stat">
              <div class="stat-value">${totalSubmissions}/${totalMembers}</div>
              <div class="stat-label">Submissions</div>
            </div>
            <div class="stat">
              <div class="stat-value">${Math.round((totalSubmissions / totalMembers) * 100)}%</div>
              <div class="stat-label">Completion Rate</div>
            </div>
          </div>
  `

  // Add snippets
  snippets.forEach((snippet: any) => {
    html += `
      <div class="snippet">
        <h3>${snippet.teamMember.name}</h3>
        <p style="font-size: 12px; color: #6b7280;">Submitted: ${formatDate(snippet.submittedAt)}</p>
        <div class="snippet-section">
          <h4>Planned:</h4>
          <p>${snippet.planned.replace(/\n/g, '<br>')}</p>
        </div>
        <div class="snippet-section">
          <h4>Accomplished:</h4>
          <p>${snippet.accomplished.replace(/\n/g, '<br>')}</p>
        </div>
        <div class="snippet-section">
          <h4>Needs Help:</h4>
          <p>${snippet.needsHelp.replace(/\n/g, '<br>')}</p>
        </div>
        ${snippet.anythingElse ? `
          <div class="snippet-section">
            <h4>Anything Else:</h4>
            <p>${snippet.anythingElse.replace(/\n/g, '<br>')}</p>
          </div>
        ` : ''}
      </div>
    `
  })

  // Add missing submissions
  if (missingSubmissions.length > 0) {
    html += `
      <div class="snippet missing">
        <h3 style="color: #ef4444;">Missing Submissions</h3>
        <ul>
          ${missingSubmissions.map((member: any) => `<li>${member.name} (${member.email})</li>`).join('')}
        </ul>
      </div>
    `
  }

  html += `
        </div>
        <div class="footer">
          <p>This is an automated summary from Team Snippets.</p>
        </div>
      </div>
    </body>
    </html>
  `

  return html
}

