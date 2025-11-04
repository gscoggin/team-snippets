import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { sendEmail, generateWeeklySummaryEmail } from '@/lib/email'
import { startOfWeek, subWeeks } from 'date-fns'

export async function POST(request: NextRequest) {
  try {
    // Get configuration
    const config = await prisma.configuration.findUnique({
      where: { key: 'main' },
    })

    if (!config) {
      return NextResponse.json(
        { error: 'Configuration not found' },
        { status: 404 }
      )
    }

    if (config.pauseSystem) {
      return NextResponse.json(
        { error: 'System is paused' },
        { status: 400 }
      )
    }

    // Get last week's start date (Monday)
    const today = new Date()
    const lastWeekStart = startOfWeek(subWeeks(today, 1), { weekStartsOn: 1 })

    // Get all active team members
    const activeMembers = await prisma.teamMember.findMany({
      where: { isActive: true },
    })

    // Get snippets for last week
    const snippets = await prisma.snippet.findMany({
      where: {
        weekStartDate: lastWeekStart,
        teamMember: {
          isActive: true,
        },
      },
      include: {
        teamMember: true,
      },
      orderBy: {
        teamMember: {
          name: 'asc',
        },
      },
    })

    // Find missing submissions
    const submittedMemberIds = new Set(snippets.map(s => s.teamMemberId))
    const missingSubmissions = activeMembers.filter(
      member => !submittedMemberIds.has(member.id)
    )

    // Calculate statistics
    const totalMembers = activeMembers.length
    const totalSubmissions = snippets.length
    const onTimeSubmissions = snippets.filter(s => !s.submittedLate).length
    const onTimeRate = totalSubmissions > 0 
      ? (onTimeSubmissions / totalSubmissions) * 100 
      : 0

    // Generate summary email
    const summary = {
      weekStartDate: lastWeekStart,
      snippets,
      missingSubmissions,
      totalSubmissions,
      totalMembers,
      onTimeRate,
    }

    const emailHtml = generateWeeklySummaryEmail(summary)

    // Parse email recipients from config
    let recipients: string[] = []
    try {
      recipients = JSON.parse(config.summaryEmailRecipients || '[]')
    } catch (e) {
      console.error('Error parsing email recipients:', e)
    }

    if (recipients.length === 0) {
      return NextResponse.json(
        { error: 'No email recipients configured' },
        { status: 400 }
      )
    }

    // Send email
    const emailResult = await sendEmail({
      to: recipients,
      subject: `Weekly Snippets Summary - Week of ${lastWeekStart.toLocaleDateString()}`,
      html: emailHtml,
    })

    if (!emailResult.success) {
      return NextResponse.json(
        { error: 'Failed to send email', details: emailResult.error },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      summary: {
        weekStartDate: lastWeekStart,
        totalSubmissions,
        totalMembers,
        missingCount: missingSubmissions.length,
      },
    })
  } catch (error) {
    console.error('Error generating summary:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const weekStartParam = searchParams.get('weekStart')

    let weekStart: Date
    if (weekStartParam) {
      weekStart = new Date(weekStartParam)
    } else {
      weekStart = startOfWeek(subWeeks(new Date(), 1), { weekStartsOn: 1 })
    }

    const snippets = await prisma.snippet.findMany({
      where: {
        weekStartDate: weekStart,
        teamMember: {
          isActive: true,
        },
      },
      include: {
        teamMember: true,
      },
      orderBy: {
        teamMember: {
          name: 'asc',
        },
      },
    })

    const activeMembers = await prisma.teamMember.findMany({
      where: { isActive: true },
    })

    const submittedMemberIds = new Set(snippets.map(s => s.teamMemberId))
    const missingSubmissions = activeMembers.filter(
      member => !submittedMemberIds.has(member.id)
    )

    return NextResponse.json({
      weekStartDate: weekStart,
      snippets,
      missingSubmissions,
      totalSubmissions: snippets.length,
      totalMembers: activeMembers.length,
    })
  } catch (error) {
    console.error('Error fetching summary:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

