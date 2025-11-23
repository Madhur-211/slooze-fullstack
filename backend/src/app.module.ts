import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { RestaurantsModule } from './restaurants/restaurants.module';
import { OrdersModule } from './orders/orders.module';

@Module({
  imports: [OrdersModule, RestaurantsModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
