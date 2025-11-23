import {
  Controller,
  Post,
  Body,
  Param,
  UseGuards,
  Request,
  Get,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('orders')
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @UseGuards(AuthGuard('jwt'))
  @Get()
  list(@Request() req) {
    return this.ordersService.list(req.user);
  }

  // POST /orders
  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Request() req, @Body() body: any) {
    return this.ordersService.create(req.user, body);
  }

  // POST /orders/:id/checkout
  @UseGuards(AuthGuard('jwt'))
  @Post(':id/checkout')
  checkout(@Param('id') id: string, @Request() req) {
    return this.ordersService.checkout(Number(id), req.user);
  }

  // POST /orders/:id/cancel
  @UseGuards(AuthGuard('jwt'))
  @Post(':id/cancel')
  cancel(@Param('id') id: string, @Request() req) {
    return this.ordersService.cancel(Number(id), req.user);
  }
}
