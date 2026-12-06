import { BadRequestException, Body, Controller, Get, HttpStatus, Param, Post } from '@nestjs/common';

@Controller('coffees')
export class CoffeesController {
  @Get()
  findAll() {
    return 'This method returns all coffees';
  }

  @Get('flavors')
  findFlavors() {
    return 'This method returns all coffee flavors';
  }

  // @Get(':id')
  // findOne(@Param() params: { id: string }) {
  //   return `This method returns the #${params.id} coffee`;
  // }
  @Get(':id')
  findOne(
    @Param('id') id: string,
    // @Res({ passthrough: true }) response: Response
  ) {
    // Like smth that looks like the check whether id exists in DB
    if (id === '42') {
      // response.status(HttpStatus.BAD_REQUEST).send('Id is invalid');
      throw new BadRequestException('Id is invalid');
    }

    return `This method returns the #${id} coffee`;
  }



  // TODO: add DTO
  @Post()
  // @HttpCode(HttpStatus.GONE)
  create(@Body() body: Record<string, string>) {

    return {
      message: 'Coffee was created',
      body
    };
  }
}
