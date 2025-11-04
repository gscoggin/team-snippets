import { NextRequest, NextResponse } from 'next/server'
import { sendReminders } from '@/lib/cron/jobs'

export async function POST(request: NextRequest) {
  try {
    const results = await sendReminders()
    return NextResponse.json({
      success: true,
      results,
    })
  } catch (error) {
    console.error('Error sending reminders:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

