import { Injectable, NotFoundException } from '@nestjs/common';
import { Coffee } from './entities/coffee.entity';
import { CreateCoffeeDto } from './dto/create-coffee.dto';
import { UpdateCoffeeDto } from './dto/update-coffee.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Flavor } from './entities/flavor.entity';
import { PaginationQueryDto } from '@/common/dto/pagination-query.dto';

@Injectable()
export class CoffeesService {
  constructor(
    @InjectRepository(Coffee)
    private readonly coffeeRepository: Repository<Coffee>,

    @InjectRepository(Flavor)
    private readonly flavorRepository: Repository<Flavor>,
  ) {}

  async findAll(paginationQuery: PaginationQueryDto) {
    const { limit, offset } = paginationQuery;

    const coffees = await this.coffeeRepository.find({
      skip: offset,
      take: limit,
      relations: {
        flavors: true,
      },
    });

    return coffees;
  }

  async findOne(id: Coffee['id']) {
    const coffee = await this.coffeeRepository.findOne({
      where: { id },
      relations: { flavors: true },
    });

    if (!coffee) {
      throw new NotFoundException(`Coffee with id #${id} was not found.`);
    }

    return coffee;
  }

  async create(createCoffeeDto: CreateCoffeeDto) {
    const flavors = await this.preloadFlavorsByName(createCoffeeDto.flavors);

    const coffee = this.coffeeRepository.create({
      ...createCoffeeDto,
      flavors,
    });

    return this.coffeeRepository.save(coffee);
  }

  async update(id: Coffee['id'], updateCoffeeDto: UpdateCoffeeDto) {
    // Omitted `flavors` means "leave flavors unchanged", not "remove all".
    const flavors =
      updateCoffeeDto.flavors &&
      (await this.preloadFlavorsByName(updateCoffeeDto.flavors));

    const coffee = await this.coffeeRepository.preload({
      id,
      ...updateCoffeeDto,
      flavors,
    });

    if (!coffee) {
      throw new NotFoundException(`Coffee with id #${id} was not found.`);
    }

    return this.coffeeRepository.save(coffee);
  }

  async remove(id: Coffee['id']) {
    const coffee = await this.findOne(id);

    return this.coffeeRepository.remove(coffee);
  }

  // Upsert keyed on the unique `name` column, so duplicate names in one request
  // or concurrent requests never create duplicate flavor rows.
  private async preloadFlavorsByName(names: string[]) {
    const uniqueNames = [...new Set(names)];

    if (uniqueNames.length === 0) {
      return [];
    }

    await this.flavorRepository.upsert(
      uniqueNames.map((name) => ({ name })),
      { conflictPaths: ['name'], skipUpdateIfNoValuesChanged: true },
    );

    return this.flavorRepository.find({ where: { name: In(uniqueNames) } });
  }
}
