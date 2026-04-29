import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class OrderService {
  
  constructor(
    @Inject('RABBITMQ_SERVICE') private client: ClientProxy
  ){}

  public handleEvent(): string {
    this.client.emit('order_created', { orderId: 123 });
    return 'Hello!'
  }


}
