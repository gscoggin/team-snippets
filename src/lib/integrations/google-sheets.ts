// Google Sheets integration for team member management
// This allows team members to be managed via a Google Spreadsheet

import { google } from 'googleapis'
import { prisma } from '@/lib/db'

export async function syncTeamMembersFromSheet() {
  try {
    // Initialize Google Sheets API
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        // Add refresh token if using OAuth
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    })

    const sheets = google.sheets({ version: 'v4', auth })
    const spreadsheetId = process.env.GOOGLE_SHEETS_ID

    if (!spreadsheetId) {
      throw new Error('GOOGLE_SHEETS_ID not configured')
    }

    // Read team members from sheet
    // Expected format: Name | Email | Active (Y/N)
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: 'Team Members!A2:C', // Adjust range as needed
    })

    const rows = response.data.values || []
    const teamMembers = []

    for (const row of rows) {
      if (row.length >= 2) {
        const [name, email, active] = row
        if (email) {
          teamMembers.push({
            name: name || email.split('@')[0],
            email: email.trim().toLowerCase(),
            isActive: active === 'Y' || active === 'Yes' || active === 'true' || active === undefined,
          })
        }
      }
    }

    // Sync with database
    for (const member of teamMembers) {
      await prisma.teamMember.upsert({
        where: { email: member.email },
        update: {
          name: member.name,
          isActive: member.isActive,
        },
        create: {
          email: member.email,
          name: member.name,
          isActive: member.isActive,
        },
      })
    }

    console.log(`Synced ${teamMembers.length} team members from Google Sheets`)
    return { success: true, count: teamMembers.length }
  } catch (error) {
    console.error('Error syncing from Google Sheets:', error)
    throw error
  }
}

