import { Controller, Get, Param } from "@nestjs/common";
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices'
import { OrderService } from "./order.service";

@Controller('order')
export class OrderController {
    
    constructor(
        private readonly orderService: OrderService
    ){}
    
    
    @EventPattern('order_created')
    public handleOrderCreated(@Payload() data: any, @Ctx() context: RmqContext) {
        const channel = context.getChannelRef();
        const originalMsg = context.getMessage();
        console.log('Processing ', data);
        channel.ack(originalMsg);
    }
    
    @Get(':id')
    public getPage(@Param('id') id: string) {
        console.log(`Request received for ID: ${id}`);
        return `Strona dla ID: ${id}`;
    }
    
    @Get()
    public getOder() {
        return this.orderService.handleEvent();
    }
}