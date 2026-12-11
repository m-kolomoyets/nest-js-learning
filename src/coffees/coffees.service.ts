import { Injectable, NotFoundException } from '@nestjs/common';
import { Coffee } from './entities/coffee.entity.js';
import { CreateCoffeeDto } from './dto/create-coffee.dto.js';
import { UpdateCoffeeDto } from './dto/update-coffee.dto.js';

@Injectable()
export class CoffeesService {
  // TODO: integrate DB pool
  private coffees: Map<Coffee['id'], Coffee> = new Map<Coffee['id'], Coffee>([
    [
      '1',
      {
        id: '1',
        name: 'Shipwreck Roast',
        brand: 'Buddy Brew',
        flavors: ['chocolate', 'vanilla'],
      },
    ],
  ]);

  findAll() {
    return [...this.coffees.values()];
  }

  findOne(id: Coffee['id']): Coffee {
    if (!this.coffees.has(id)) {
      throw new NotFoundException(`Coffee with id #${id} was not found.`);
    }

    return this.coffees.get(id)!;
  }

  // TODO: add DTO
  create(createCoffeeDto: CreateCoffeeDto) {
    // NOTE: temp solution for unique ids;
    const newCoffeeId = new Date().getTime().toString();

    const newCoffee = {
      id: newCoffeeId,
      ...createCoffeeDto,
    };

    this.coffees.set(newCoffeeId, newCoffee);

    return newCoffee;
  }

  // TODO: add DTO
  update(id: Coffee['id'], updateCoffeeDto: UpdateCoffeeDto) {
    const coffeeToUpdate = this.findOne(id);

    const updatedCoffee = { ...coffeeToUpdate, ...updateCoffeeDto };

    this.coffees.set(id, updatedCoffee);

    return updatedCoffee;
  }

  remove(id: Coffee['id']) {
    const coffeeToDelete = this.findOne(id);

    this.coffees.delete(id);

    return coffeeToDelete;
  }
}
