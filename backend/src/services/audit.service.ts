// Immutable Audit Logging service for VoteKinetic platform.

import { prisma } from '../db/prisma';

/**
 * Service class responsible for creating append-only audit log records
 * in the database for civic transparency, forensics, and observer verification.
 */
export class AuditService {
  /**
   * Logs a critical action to the immutable audit log table.
   *
   * @param action - Verb representing the event (e.g. 'VOTE_CAST', 'ELECTION_CREATED', 'ROLE_ASSIGNED')
   * @param entityType - Domain entity type affected (e.g. 'ELECTION', 'USER', 'BALLOT', 'ORGANIZATION')
   * @param entityId - Identifier of the entity operated on
   * @param userId - Optional ID of the user performing the action (omitted or masked for anonymous voting)
   * @param details - Arbitrary metadata or diff payload to be JSON-serialized
   * @param ipAddress - Client IP address extracted from the incoming HTTP request
   */
  static async log(
    action: string,
    entityType: string,
    entityId: string,
    userId?: string,
    details?: any,
    ipAddress?: string
  ) {
    try {
      await prisma.auditLog.create({
        data: {
          action,
          entityType,
          entityId,
          userId,
          details: details ? JSON.stringify(details) : undefined,
          ipAddress
        }
      });
    } catch (error) {
      console.error('[AUDIT ERROR] Failed to write to audit log:', error);
    }
  }
}
