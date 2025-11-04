import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { startOfWeek, addDays } from 'date-fns'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, name, planned, accomplished, needsHelp, anythingElse } = body

    // Validate required fields
    if (!email || !name || !planned || !accomplished || !needsHelp) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Get or create team member
    let teamMember = await prisma.teamMember.findUnique({
      where: { email },
    })

    if (!teamMember) {
      teamMember = await prisma.teamMember.create({
        data: {
          email,
          name,
          isActive: true,
        },
      })
    } else {
      // Update name if it changed
      if (teamMember.name !== name) {
        teamMember = await prisma.teamMember.update({
          where: { id: teamMember.id },
          data: { name },
        })
      }
    }

    // Calculate week start date (Monday)
    const today = new Date()
    const weekStart = startOfWeek(today, { weekStartsOn: 1 })

    // Calculate total word count
    const wordCount = [
      planned,
      accomplished,
      needsHelp,
      anythingElse || '',
    ].reduce((total, text) => {
      return total + text.trim().split(/\s+/).filter(word => word.length > 0).length
    }, 0)

    // Check if snippet already exists for this week
    const existingSnippet = await prisma.snippet.findUnique({
      where: {
        teamMemberId_weekStartDate: {
          teamMemberId: teamMember.id,
          weekStartDate: weekStart,
        },
      },
    })

    let snippet
    if (existingSnippet) {
      // Update existing snippet
      snippet = await prisma.snippet.update({
        where: { id: existingSnippet.id },
        data: {
          planned,
          accomplished,
          needsHelp,
          anythingElse: anythingElse || null,
          wordCount,
          submittedAt: new Date(),
        },
      })
    } else {
      // Create new snippet
      snippet = await prisma.snippet.create({
        data: {
          teamMemberId: teamMember.id,
          weekStartDate: weekStart,
          planned,
          accomplished,
          needsHelp,
          anythingElse: anythingElse || null,
          wordCount,
          submittedLate: false, // TODO: Check against deadline
        },
      })
    }

    return NextResponse.json({
      success: true,
      snippet: {
        id: snippet.id,
        weekStartDate: snippet.weekStartDate,
        submittedAt: snippet.submittedAt,
      },
    })
  } catch (error) {
    console.error('Error creating snippet:', error)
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
    const email = searchParams.get('email')

    let weekStart: Date
    if (weekStartParam) {
      weekStart = new Date(weekStartParam)
    } else {
      weekStart = startOfWeek(new Date(), { weekStartsOn: 1 })
    }

    const where: any = { weekStartDate: weekStart }
    if (email) {
      const teamMember = await prisma.teamMember.findUnique({
        where: { email },
      })
      if (teamMember) {
        where.teamMemberId = teamMember.id
      } else {
        return NextResponse.json({ snippets: [] })
      }
    }

    const snippets = await prisma.snippet.findMany({
      where,
      include: {
        teamMember: true,
      },
      orderBy: {
        submittedAt: 'desc',
      },
    })

    return NextResponse.json({ snippets })
  } catch (error) {
    console.error('Error fetching snippets:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

