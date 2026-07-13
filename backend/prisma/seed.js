import 'dotenv/config'; // Ensure env vars are loaded when running script standalone
import prisma from '../src/config/db.config.js';
import { hashPassword } from '../src/utils/password.util.js';

async function main() {
  const seedEmail = process.env.SEED_ADMIN_EMAIL || 'admin@ticketbooking.com';
  const seedName = process.env.SEED_ADMIN_NAME || 'System Administrator';
  const seedPhone = process.env.SEED_ADMIN_PHONE || '9999999999';
  const seedPassword = process.env.SEED_ADMIN_PASSWORD || 'Admin@123';

  console.log(`Checking for existing admin account with email: ${seedEmail}...`);

  const existingAdmin = await prisma.user.findFirst({
    where: { email: seedEmail }
  });

  if (existingAdmin) {
    console.log('ℹ Admin already exists.');
    return;
  }

  const passwordHash = await hashPassword(seedPassword);

  await prisma.user.create({
    data: {
      name: seedName,
      email: seedEmail,
      phoneNumber: seedPhone,
      passwordHash: passwordHash,
      role: 'ADMIN',
      isVerified: true,
      isActive: true
    }
  });

  console.log('\n✔ Admin user created successfully.');
  console.log('Email:');
  console.log(seedEmail);
  console.log('Password:');
  console.log(seedPassword);
  console.log('');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
