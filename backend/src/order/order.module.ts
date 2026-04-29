import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderResolver } from './order.resolver';
import { OrderController } from './order.controller';

@Module({
  providers: [OrderResolver, OrderService],
  controllers: [OrderController]
})
export class OrderModule {}
