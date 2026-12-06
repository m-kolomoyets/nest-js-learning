import { Body, Controller, Get, Param, Post } from '@nestjs/common';

@Controller('coffees')
export class CoffeesController {
  @Get()
  findAll() {
    return 'This method returns all coffees';
  }

  // @Get(':id')
  // findOne(@Param() params: { id: string }) {
  //   return `This method returns the #${params.id} coffee`;
  // }
  @Get(':id')
  findOne(@Param('id') id: string) {
    return `This method returns the #${id} coffee`;
  }

  @Get('flavors')
  findFlavors() {
    return 'This method returns all coffee flavors';
  }

  // TODO: add DTO
  @Post()
  create(@Body() body: Record<string, string>) {

    return {
      message: 'Coffee was created',
      body
    };
  }
}
