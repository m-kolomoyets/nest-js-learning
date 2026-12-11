import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Flavor } from './flavor.entity.js';

@Entity()
export class Coffee {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  brand: string;

  @JoinTable()
  @ManyToMany(
    (_type) => {
      return Flavor;
    },
    (flavor) => {
      return flavor.coffees;
    },
    {
      cascade: true,
    },
  )
  flavors: Flavor[];
}
