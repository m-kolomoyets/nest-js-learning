import { Injectable, NotFoundException } from '@nestjs/common';
import { Coffee } from './entities/coffee.entity.js';
import { CreateCoffeeDto } from './dto/create-coffee.dto.js';
import { UpdateCoffeeDto } from './dto/update-coffee.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class CoffeesService {
  constructor(
    @InjectRepository(Coffee)
    private readonly coffeeRepository: Repository<Coffee>,
  ) {}

  async findAll() {
    const coffees = await this.coffeeRepository.find({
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

  create(createCoffeeDto: CreateCoffeeDto) {
    const coffee = this.coffeeRepository.create(createCoffeeDto);

    return this.coffeeRepository.save(coffee);
  }

  async update(id: Coffee['id'], updateCoffeeDto: UpdateCoffeeDto) {
    const coffee = await this.coffeeRepository.preload({
      id,
      ...updateCoffeeDto,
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
}
