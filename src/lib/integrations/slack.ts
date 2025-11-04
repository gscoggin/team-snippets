// Slack integration for reminders

import { WebClient } from '@slack/web-api'
import { prisma } from '@/lib/db'

const slackClient = new WebClient(process.env.SLACK_BOT_TOKEN)

export async function sendSlackReminder(teamMemberEmail: string, submissionUrl: string) {
  try {
    // Find team member by email
    const teamMember = await prisma.teamMember.findUnique({
      where: { email: teamMemberEmail },
    })

    if (!teamMember || !teamMember.slackUserId) {
      console.log(`No Slack user ID found for ${teamMemberEmail}`)
      return { success: false, error: 'No Slack user ID' }
    }

    // Send DM to team member
    const result = await slackClient.chat.postMessage({
      channel: teamMember.slackUserId,
      text: `Hi ${teamMember.name}! 👋 This is a reminder to submit your weekly snippet.`,
      blocks: [
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `Hi ${teamMember.name}! 👋\n\nThis is a reminder to submit your weekly snippet. Please share:\n• What you planned to get done\n• What you got done\n• What you need help with\n• Anything else`,
          },
        },
        {
          type: 'actions',
          elements: [
            {
              type: 'button',
              text: {
                type: 'plain_text',
                text: 'Submit Snippet',
              },
              url: submissionUrl,
              style: 'primary',
            },
          ],
        },
      ],
    })

    return { success: true, ts: result.ts }
  } catch (error) {
    console.error('Error sending Slack reminder:', error)
    return { success: false, error }
  }
}

export async function sendSlackReminderToChannel(message: string) {
  try {
    const channelId = process.env.SLACK_CHANNEL_ID
    if (!channelId) {
      throw new Error('SLACK_CHANNEL_ID not configured')
    }

    const result = await slackClient.chat.postMessage({
      channel: channelId,
      text: message,
    })

    return { success: true, ts: result.ts }
  } catch (error) {
    console.error('Error sending Slack message to channel:', error)
    return { success: false, error }
  }
}

