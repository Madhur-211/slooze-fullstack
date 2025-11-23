import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class RestaurantsService {
  findAll() {
    return prisma.restaurant.findMany();
  }

  findOne(id: number) {
    return prisma.restaurant.findUnique({
      where: { id },
      include: { menuItems: true },
    });
  }
}
