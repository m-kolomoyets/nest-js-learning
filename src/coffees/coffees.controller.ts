import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  paginationQuerySchema,
  type PaginationQuerySchema,
} from '../lib/schemas/query.js';
import { CoffeesService } from './coffees.service.js';
import { Coffee } from './entities/coffee.entity.js';
import { CreateCoffeeDto } from './dto/create-coffee.dto.js';
import { UpdateCoffeeDto } from './dto/update-coffee.dto.js';

@Controller('coffees')
export class CoffeesController {
  constructor(private readonly coffeesService: CoffeesService) {}

  @Get()
  findAll(@Query() query: PaginationQuerySchema) {
    // TODO: generative query/body/params validation without declarative .parse
    // const validatedQuery = paginationQuerySchema.parse(query);

    // const { page, page_size } = validatedQuery;

    // return {
    //   message: 'This method returns all coffees',
    //   total: 1,
    //   page,
    //   page_size,
    //   next_page: null,
    //   prev_page: null,
    //   coffees: [],
    // };

    const coffees = this.coffeesService.findAll();

    return {
      message: 'This method returns all coffees',
      coffees,
    };
  }

  // @Get(':id')
  // findOne(@Param() params: { id: string }) {
  //   return `This method returns the #${params.id} coffee`;
  // }
  @Get(':id')
  findOne(
    @Param('id') id: Coffee['id'],
    // @Res({ passthrough: true }) response: Response
  ) {
    const coffee = this.coffeesService.findOne(id);

    return {
      message: `This method returns the #${id} coffee`,
      coffee,
    };
  }

  @Post()
  // @HttpCode(HttpStatus.GONE)
  create(@Body() createCoffeeDto: CreateCoffeeDto) {
    const newCoffee = this.coffeesService.create(createCoffeeDto);

    return {
      message: 'Coffee was created',
      coffee: newCoffee,
    };
  }

  @Patch(':id')
  update(
    @Param('id') id: Coffee['id'],
    @Body() updateCoffeeDto: UpdateCoffeeDto,
  ) {
    const coffeeToUpdate = this.coffeesService.findOne(id);

    const updatedCoffee = this.coffeesService.update(id, {
      ...coffeeToUpdate,
      ...updateCoffeeDto,
    });

    return {
      message: `This method updates #${id} coffee`,
      coffee: updatedCoffee,
    };
  }

  @Delete(':id')
  remove(@Param('id') id: Coffee['id']) {
    const removedCoffee = this.coffeesService.remove(id);

    return {
      message: `This method removes #${id} coffee`,
      coffee: removedCoffee,
    };
  }
}
