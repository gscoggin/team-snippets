import cron from 'node-cron'
import { prisma } from '@/lib/db'
import { sendEmail, generateReminderEmail } from '@/lib/email'
import { startOfWeek, addDays, format, parseISO } from 'date-fns'

// This will be called by the API route or a separate worker process
export async function sendReminders() {
  try {
    const config = await prisma.configuration.findUnique({
      where: { key: 'main' },
    })

    if (!config || config.pauseSystem) {
      console.log('System is paused or not configured')
      return
    }

    // Calculate current week's deadline
    const today = new Date()
    const weekStart = startOfWeek(today, { weekStartsOn: 1 })
    
    // Get active team members
    const activeMembers = await prisma.teamMember.findMany({
      where: { isActive: true },
    })

    const submissionUrl = `${process.env.NEXT_PUBLIC_APP_URL}/submit`

    // Send reminders to all active members
    const results = []
    for (const member of activeMembers) {
      // Check if they've already submitted this week
      const existingSnippet = await prisma.snippet.findUnique({
        where: {
          teamMemberId_weekStartDate: {
            teamMemberId: member.id,
            weekStartDate: weekStart,
          },
        },
      })

      if (existingSnippet) {
        console.log(`Skipping ${member.email} - already submitted`)
        continue
      }

      // Send email reminder
      const emailHtml = generateReminderEmail(member.name, submissionUrl)
      const emailResult = await sendEmail({
        to: member.email,
        subject: 'Reminder: Submit Your Weekly Snippet',
        html: emailHtml,
      })

      // Log reminder
      await prisma.reminderLog.create({
        data: {
          teamMemberId: member.id,
          weekStartDate: weekStart,
          channel: 'email',
          status: emailResult.success ? 'sent' : 'failed',
          errorMessage: emailResult.success ? null : String(emailResult.error),
        },
      })

      results.push({
        member: member.email,
        success: emailResult.success,
      })
    }

    console.log(`Sent ${results.filter(r => r.success).length} reminders`)
    return results
  } catch (error) {
    console.error('Error sending reminders:', error)
    throw error
  }
}

export async function generateWeeklySummary() {
  try {
    // This would be called by the summaries API route
    // or scheduled separately
    const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/summaries`, {
      method: 'POST',
    })
    return await response.json()
  } catch (error) {
    console.error('Error generating weekly summary:', error)
    throw error
  }
}

// Set up cron jobs (this would typically run in a separate worker process)
export function setupCronJobs() {
  // Send reminders - runs daily at 9am (configurable)
  cron.schedule('0 9 * * *', async () => {
    console.log('Running daily reminder check...')
    await sendReminders()
  })

  // Generate weekly summary - runs Monday at 9am
  cron.schedule('0 9 * * 1', async () => {
    console.log('Generating weekly summary...')
    await generateWeeklySummary()
  })

  console.log('Cron jobs scheduled')
}

