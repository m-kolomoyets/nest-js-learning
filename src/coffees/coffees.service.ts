import { Injectable, NotFoundException } from '@nestjs/common';
import { Coffee } from './entities/coffee.entity.js';
import { CreateCoffeeDto } from './dto/create-coffee.dto.js';
import { UpdateCoffeeDto } from './dto/update-coffee.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Flavor } from './entities/flavor.entity.js';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';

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
    const flavors = await Promise.all(
      createCoffeeDto.flavors.map((flavor) => {
        return this.preloadFlavorByName(flavor);
      }),
    );

    const coffee = this.coffeeRepository.create({
      ...createCoffeeDto,
      flavors,
    });

    return this.coffeeRepository.save(coffee);
  }

  async update(id: Coffee['id'], updateCoffeeDto: UpdateCoffeeDto) {
    const flavorsToUpdateInCoffee = updateCoffeeDto?.flavors ?? [];

    const flavors = await Promise.all(
      flavorsToUpdateInCoffee.map((flavor) => {
        return this.preloadFlavorByName(flavor);
      }),
    );

    const coffee = await this.coffeeRepository.preload({
      id,
      ...updateCoffeeDto,
      flavors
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

  // (??) Separate module for Flavors ??
  private async preloadFlavorByName(name: string) {
    const flavor = await this.flavorRepository.findOne({ where: { name } });

    if (!flavor) {
      return this.flavorRepository.create({ name });
    }

    return flavor;
  }
}
