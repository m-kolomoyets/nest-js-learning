import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Coffee } from './coffee.entity.js';

@Entity()
export class Flavor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @ManyToMany(
    (_type) => {
      return Coffee;
    },
    (coffee) => {
      return coffee.flavors;
    },
  )
  coffees: string[];
}
