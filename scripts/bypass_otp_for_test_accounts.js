const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log("🔓 Bypassing OTP / Setting isPasswordChanged = true for all admin and staff accounts...");

  const result = await prisma.user.updateMany({
    where: {
      role: {
        in: [
          'ADMIN',
          'BARANGAY_CAPTAIN',
          'BARANGAY_ADMIN',
          'MDRRMO_ADMIN',
          'MPDC_ZONING',
          'BFP',
          'ASSESSOR',
          'ENGINEER',
          'TREASURY_STAFF',
          'ADMIN_AIDE',
          'RIDER',
          'RHU_ADMIN',
          'RHU_CENTER_ADMIN',
          'RHU_DOCTOR',
          'RHU_PHARMACY',
          'POSO_OFFICER',
          'MAYOR'
        ]
      }
    },
    data: {
      isPasswordChanged: true,
      isEmailVerified: true,
      isActive: true,
    }
  });

  console.log(`✅ Successfully updated ${result.count} administrative/staff users to isPasswordChanged=true & isEmailVerified=true!`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
