import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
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
  async findAll(@Query() query: PaginationQuerySchema) {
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

    const coffees = await this.coffeesService.findAll();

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
  async findOne(
    @Param('id', ParseIntPipe) id: Coffee['id'],
    // @Res({ passthrough: true }) response: Response
  ) {
    const coffee = await this.coffeesService.findOne(id);

    return {
      message: `This method returns the #${id} coffee`,
      coffee,
    };
  }

  @Post()
  // @HttpCode(HttpStatus.GONE)
  async create(@Body() createCoffeeDto: CreateCoffeeDto) {
    const newCoffee = await this.coffeesService.create(createCoffeeDto);

    return {
      message: 'Coffee was created',
      coffee: newCoffee,
    };
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: Coffee['id'],
    @Body() updateCoffeeDto: UpdateCoffeeDto,
  ) {
    const updatedCoffee = await this.coffeesService.update(id, updateCoffeeDto);

    return {
      message: `This method updates #${id} coffee`,
      coffee: updatedCoffee,
    };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: Coffee['id']) {
    const removedCoffee = await this.coffeesService.remove(id);

    return {
      message: `This method removes #${id} coffee`,
      coffee: removedCoffee,
    };
  }
}
