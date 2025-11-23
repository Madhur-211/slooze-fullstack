import { Controller, Get, Param } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Controller('users')
export class UsersController {
  @Get()
  async findAll() {
    return prisma.user.findMany();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return prisma.user.findUnique({ where: { id: Number(id) } });
  }
}
