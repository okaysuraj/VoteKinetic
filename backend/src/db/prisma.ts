// Prisma ORM Client Singleton instance.

import { PrismaClient } from '@prisma/client';

/** Augment global object with Prisma instance in development environments */
const globalForPrisma = global as unknown as { prisma: PrismaClient };

/**
 * Shared PrismaClient database client instance.
 * Uses cached instance if available or instantiates a new client.
 */
export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
