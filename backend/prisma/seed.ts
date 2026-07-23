import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.bank.createMany({
    data: [
      { name: 'HDFC Bank', code: 'hdfc' },
      { name: 'ICICI Bank', code: 'icici' },
      { name: 'SBI Bank', code: 'sbi' },
    ],
    skipDuplicates: true,
  });
}

main()
  .then(() => console.log('✅ Banks Seeded'))
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());