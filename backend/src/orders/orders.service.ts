import { Injectable, ForbiddenException } from '@nestjs/common';
import { Country, PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

@Injectable()
export class OrdersService {
  async create(
    user: { id: number; country: Country },
    dto: {
      restaurantId: number;
      items: { itemId: number; qty: number }[];
    },
  ) {
    // dto: { restaurantId, items: [{itemId, qty}], country }
    // compute total and save items as JSON
    const menuItems = await prisma.menuItem.findMany({
      where: { id: { in: dto.items.map((i) => i.itemId) } },
    });
    const itemsDetailed = dto.items.map((i) => {
      const mi = menuItems.find((m) => m.id === i.itemId);

      if (!mi) {
        throw new Error(`Menu item with id ${i.itemId} does not exist`);
      }

      return {
        itemId: mi.id,
        name: mi.name,
        price: mi.price,
        qty: i.qty,
      };
    });

    const total = itemsDetailed.reduce((s, it) => s + it.price * it.qty, 0);
    const order = await prisma.order.create({
      data: {
        userId: user.id,
        restaurantId: dto.restaurantId,
        items: itemsDetailed,
        total,
        country: user.country, // enforce user's country
      },
    });
    return order;
  }

  async checkout(orderId, user) {
    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new Error('Not found');
    if (user.role === 'MEMBER')
      throw new ForbiddenException('Members cannot checkout');
    const updated = await prisma.order.update({
      where: { id: orderId },
      data: { paymentStatus: 'PAID', status: 'COMPLETED' },
    });
    return updated;
  }

  async cancel(orderId, user) {
    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new Error('Not found');
    if (user.role === 'MEMBER')
      throw new ForbiddenException('Members cannot cancel');
    const updated = await prisma.order.update({
      where: { id: orderId },
      data: { status: 'CANCELLED' },
    });
    return updated;
  }

  async list(user) {
    return prisma.order.findMany({
      where: { userId: user.id },
      orderBy: { id: 'desc' },
    });
  }
}
