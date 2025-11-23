import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';
const prisma = new PrismaClient();

async function main() {
  const pwd = await bcrypt.hash('pass123', 10);

  await prisma.user.upsert({
    where: { email: 'admin@slooze.com' },
    update: {},
    create: {
      email: 'admin@slooze.com',
      name: 'Admin',
      password: pwd,
      role: 'ADMIN',
      country: 'INDIA',
    },
  });

  await prisma.user.upsert({
    where: { email: 'mgr@us.com' },
    update: {},
    create: {
      email: 'mgr@us.com',
      name: 'Manager US',
      password: pwd,
      role: 'MANAGER',
      country: 'AMERICA',
    },
  });

  await prisma.user.upsert({
    where: { email: 'member@in.com' },
    update: {},
    create: {
      email: 'member@in.com',
      name: 'Member IN',
      password: pwd,
      role: 'MEMBER',
      country: 'INDIA',
    },
  });

  await prisma.restaurant.create({
    data: {
      name: 'Spice Hub',
      country: 'INDIA',
      menuItems: {
        create: [
          { name: 'Paneer Butter Masala', price: 6.5 },
          { name: 'Roti', price: 0.5 },
        ],
      },
    },
  });

  await prisma.restaurant.create({
    data: {
      name: 'Burger House',
      country: 'AMERICA',
      menuItems: { create: [{ name: 'Cheese Burger', price: 8.0 }] },
    },
  });
}
main().finally(() => prisma.$disconnect());
