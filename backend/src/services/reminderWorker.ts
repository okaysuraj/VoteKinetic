// In-process worker that dispatches due election reminders as persistent notifications.
import { prisma } from '../db/prisma';
import { AuditService } from './audit.service';

const POLL_INTERVAL_MS = 60_000;
let workerHandle: NodeJS.Timeout | null = null;
let running = false;

export async function dispatchDueReminders(): Promise<{ processed: number; notificationsCreated: number }> {
  if (running) return { processed: 0, notificationsCreated: 0 };
  running = true;
  let processed = 0;
  let notificationsCreated = 0;

  try {
    const dueReminders = await prisma.reminder.findMany({
      where: {
        sent: false,
        scheduledAt: { lte: new Date() },
      },
      include: {
        election: { select: { id: true, title: true } },
      },
      take: 25,
    });

    for (const reminder of dueReminders) {
      const eligibilities = await prisma.eligibility.findMany({
        where: { electionId: reminder.electionId, hasVoted: false },
        select: { email: true },
      });
      const emails = eligibilities.map(e => e.email);
      const users = emails.length > 0
        ? await prisma.user.findMany({
            where: { email: { in: emails }, isActive: true },
            select: { id: true },
          })
        : [];

      await prisma.$transaction(async (tx) => {
        if (users.length > 0) {
          await tx.notification.createMany({
            data: users.map(u => ({
              userId: u.id,
              title: `Reminder: ${reminder.election.title}`,
              content: reminder.message || `Voting is open for ${reminder.election.title}.`,
              type: 'ballot',
            })),
          });
          notificationsCreated += users.length;
        }
        await tx.reminder.update({
          where: { id: reminder.id },
          data: { sent: true },
        });
      });

      processed += 1;
      await AuditService.log('REMINDER_DISPATCHED', 'ELECTION', reminder.electionId, undefined, {
        reminderId: reminder.id,
        notificationsCreated: users.length,
        channel: reminder.type,
      });
    }
  } catch (error) {
    console.error('[REMINDER WORKER] Error dispatching reminders:', error);
  } finally {
    running = false;
  }

  return { processed, notificationsCreated };
}

export function startReminderWorker() {
  if (workerHandle) return workerHandle;
  workerHandle = setInterval(() => {
    void dispatchDueReminders();
  }, POLL_INTERVAL_MS);
  workerHandle.unref?.();
  return workerHandle;
}
