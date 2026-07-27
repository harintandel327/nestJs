import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  findAll() {
    return this.appService.findall();
  }

  @Get(':id')
  findone(@Param('id') id: string) {
    return this.appService.findone(+id);
  }

  @Post()
  create(@Body('name') name: string) {
    return this.appService.create(name);
  }
}