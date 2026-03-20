import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seed() {
  // Exemplo de conversão inicial
  await prisma.conversion.create({
    data: {
      user_id: 'demo_user_001',
      source: 'tiktok_ads',
      funnel: 'link_in_bio_launch',
      revenue: 49.90,
    },
  });
  console.log('✅ Seed completo');
}

seed()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
