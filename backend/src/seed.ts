// Database and Firebase Auth Seeding Utility.

import 'dotenv/config';
import { admin, firebaseApp } from './config/firebase';
import { prisma } from './db/prisma';

/** Standard development password for all seeded demo accounts */
const DEMO_PASSWORD = 'password123';

/** Seed definition records for representative civic roles */
const DEMO_USERS = [
  {
    email: 'voter@votekinetic.com',
    displayName: 'Demo Voter',
    roleName: 'VOTER',
  },
  {
    email: 'admin@votekinetic.com',
    displayName: 'Demo Admin',
    roleName: 'ORG_ADMIN',
  },
  {
    email: 'observer@votekinetic.com',
    displayName: 'Demo Observer',
    roleName: 'OBSERVER',
  },
  {
    email: 'superadmin@votekinetic.com',
    displayName: 'Demo Super Admin',
    roleName: 'SUPER_ADMIN',
  },
];

/** Canonical list of platform roles and granular permissions */
const ALL_ROLES = [
  { name: 'SUPER_ADMIN', permissions: ['*'] },
  { name: 'ORG_ADMIN', permissions: ['org:manage', 'election:manage', 'user:manage'] },
  { name: 'ELECTION_ADMIN', permissions: ['election:manage', 'candidate:manage'] },
  { name: 'OBSERVER', permissions: ['election:observe', 'audit:read'] },
  { name: 'AUDITOR', permissions: ['audit:read', 'audit:export'] },
  { name: 'VOTER', permissions: ['election:vote', 'election:view'] },
];

/**
 * Main seeding routine.
 * Upserts role models, ensures Firebase user existence, and configures role assignments.
 */
async function seed() {
  if (!firebaseApp) {
    console.error('❌ Firebase Admin not initialized. Check your .env file.');
    process.exit(1);
  }

  console.log('🌱 Seeding roles...');

  // Upsert all roles
  for (const role of ALL_ROLES) {
    await prisma.role.upsert({
      where: { name: role.name },
      update: { permissions: role.permissions },
      create: { name: role.name, permissions: role.permissions },
    });
    console.log(`  ✅ Role: ${role.name}`);
  }

  console.log('\n🌱 Seeding demo users...');

  for (const demo of DEMO_USERS) {
    let firebaseUid: string;

    // Create or get Firebase Auth user
    try {
      const existingUser = await admin.auth().getUserByEmail(demo.email);
      firebaseUid = existingUser.uid;
      console.log(`  ℹ️  Firebase user already exists: ${demo.email} (${firebaseUid})`);
    } catch (err: any) {
      if (err.code === 'auth/user-not-found') {
        const newUser = await admin.auth().createUser({
          email: demo.email,
          password: DEMO_PASSWORD,
          displayName: demo.displayName,
          emailVerified: true,
        });
        firebaseUid = newUser.uid;
        console.log(`  ✅ Created Firebase user: ${demo.email} (${firebaseUid})`);
      } else {
        console.error(`  ❌ Error looking up ${demo.email}:`, err.message);
        continue;
      }
    }

    // Upsert user in database
    const dbUser = await prisma.user.upsert({
      where: { firebaseUid },
      update: {
        email: demo.email,
        displayName: demo.displayName,
      },
      create: {
        firebaseUid,
        email: demo.email,
        displayName: demo.displayName,
      },
    });
    console.log(`  ✅ DB user synced: ${demo.email}`);

    // Find the role
    const role = await prisma.role.findUnique({
      where: { name: demo.roleName },
    });

    if (role) {
      // Upsert the user-role assignment
      await prisma.userRole.upsert({
        where: {
          userId_roleId_organizationId_electionId: {
            userId: dbUser.id,
            roleId: role.id,
            organizationId: '',
            electionId: '',
          },
        },
        update: {},
        create: {
          userId: dbUser.id,
          roleId: role.id,
        },
      });
      console.log(`  ✅ Assigned role ${demo.roleName} to ${demo.email}`);
    }
  }

  console.log('\n✅ Seed complete!');
  console.log('\n📋 Demo credentials:');
  console.log('──────────────────────────────────────');
  for (const demo of DEMO_USERS) {
    console.log(`  ${demo.roleName.padEnd(16)} → ${demo.email} / ${DEMO_PASSWORD}`);
  }
  console.log('──────────────────────────────────────');
}

seed()
  .catch((err) => {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
