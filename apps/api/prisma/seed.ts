import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ── Admin User ──────────────────────────────────────────────────────────────
  const hashedPassword = await bcrypt.hash('Admin@LJB2026', 12);
  await prisma.user.upsert({
    where: { email: 'admin@lestari.co.id' },
    update: {},
    create: {
      email: 'admin@lestari.co.id',
      password: hashedPassword,
      role: 'SUPER_ADMIN',
    },
  });
  console.log('✅ Admin user created');

  // ── Sample Products ─────────────────────────────────────────────────────────
  const products = [
    {
      slug: 'jahe-merah-kapsul',
      nameId: 'Jahe Merah Kapsul',
      nameEn: 'Red Ginger Capsule',
      descriptionId:
        'Suplemen herbal dari jahe merah pilihan yang membantu menjaga daya tahan tubuh dan kesehatan pencernaan.',
      descriptionEn:
        'Herbal supplement from selected red ginger that helps maintain immunity and digestive health.',
      image: 'https://res.cloudinary.com/placeholder/image/upload/v1/products/jahe-merah.jpg',
      category: 'Suplemen',
      tokopediaUrl: 'https://tokopedia.com/lestari-jaya-bangsa/jahe-merah-kapsul',
      shopeeUrl: 'https://shopee.co.id/lestari-jaya-bangsa/jahe-merah-kapsul',
    },
    {
      slug: 'temulawak-ekstrak',
      nameId: 'Ekstrak Temulawak',
      nameEn: 'Curcuma Xanthorrhiza Extract',
      descriptionId:
        'Ekstrak temulawak murni yang baik untuk kesehatan hati dan meningkatkan nafsu makan.',
      descriptionEn:
        'Pure curcuma xanthorrhiza extract that is good for liver health and increasing appetite.',
      image: 'https://res.cloudinary.com/placeholder/image/upload/v1/products/temulawak.jpg',
      category: 'Ekstrak Herbal',
      tokopediaUrl: 'https://tokopedia.com/lestari-jaya-bangsa/temulawak-ekstrak',
      shopeeUrl: 'https://shopee.co.id/lestari-jaya-bangsa/temulawak-ekstrak',
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }
  console.log(`✅ ${products.length} sample products created`);

  // ── Sample Certifications ───────────────────────────────────────────────────
  await prisma.certification.createMany({
    skipDuplicates: true,
    data: [
      {
        nameId: 'Sertifikat BPOM RI',
        nameEn: 'BPOM RI Certificate',
        issuedBy: 'Badan Pengawas Obat dan Makanan Republik Indonesia',
        issuedDate: new Date('2024-01-15'),
        expiryDate: new Date('2029-01-15'),
      },
      {
        nameId: 'Sertifikat Halal MUI',
        nameEn: 'MUI Halal Certificate',
        issuedBy: 'Majelis Ulama Indonesia',
        issuedDate: new Date('2023-06-01'),
        expiryDate: new Date('2025-06-01'),
      },
    ],
  });
  console.log('✅ Sample certifications created');

  console.log('🎉 Seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
