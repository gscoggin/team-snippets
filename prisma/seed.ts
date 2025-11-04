import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create default configuration
  const config = await prisma.configuration.upsert({
    where: { key: 'main' },
    update: {},
    create: {
      key: 'main',
      value: 'main',
      deadlineDay: 'friday',
      deadlineHour: 17,
      deadlineTimezone: 'America/New_York',
      reminderDaysBefore: '[2,1]',
      reminderHour: 9,
      summaryEmailRecipients: JSON.stringify(['manager@example.com']),
      summarySendDay: 'monday',
      pauseSystem: false,
      enableSlackReminders: false,
      enableGoogleChatReminders: false,
      enableGoogleSheetsSync: false,
      enableGoogleGroupsSync: false,
    },
  })

  console.log('Configuration created:', config)

  // Example: Create a sample team member (remove in production)
  // const teamMember = await prisma.teamMember.create({
  //   data: {
  //     email: 'team.member@example.com',
  //     name: 'Team Member',
  //     isActive: true,
  //   },
  // })
  // console.log('Team member created:', teamMember)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

