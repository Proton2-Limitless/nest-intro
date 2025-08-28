import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { Public } from './users/decorators/-public.decorator';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Public()
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
// this is dependency injection which is a form of inversion of control
// AppController is a controller that handles incoming requests and returns responses
// AppService is a service that contains the business logic for the application
// The @Controller() decorator marks this class as a controller
// The @Get() decorator marks the getHello method as a handler for GET requests to the root paths
