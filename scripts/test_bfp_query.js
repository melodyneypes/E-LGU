const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const ENGINEERING_PERMIT_CODES = [
  "BUILDING_PERMIT",
  "OCCUPANCY_PERMIT",
  "FENCING_PERMIT",
  "DEMOLITION_PERMIT"
];

async function testQuery() {
  console.log("Testing BFP query...");

  const where1 = {
    type: { code: { in: [...ENGINEERING_PERMIT_CODES] } },
    additionalData: {
      path: ['feeAssessment', 'bfpSubmitted'],
      equals: true,
    }
  };

  try {
    const res1 = await prisma.transaction.findMany({
      where: where1,
      include: { type: true, user: true }
    });
    console.log(`With Prisma JSON path filter: found ${res1.length} transactions.`);
  } catch (err) {
    console.error("Prisma JSON path filter failed:", err.message);
  }

  // Raw count of engineering permits
  const rawPermits = await prisma.transaction.findMany({
    where: {
      type: { code: { in: [...ENGINEERING_PERMIT_CODES] } }
    },
    include: { type: true }
  });
  console.log(`Raw engineering permits total: ${rawPermits.length}`);

  const withBfp = rawPermits.filter(t => {
    const addData = t.additionalData;
    return addData && addData.feeAssessment && addData.feeAssessment.bfpSubmitted === true;
  });
  console.log(`In-memory filtered with bfpSubmitted: ${withBfp.length}`);
}

testQuery().catch(console.error).finally(() => prisma.$disconnect());
