import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Coffee } from './coffee.entity';

@Entity()
export class Flavor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @ManyToMany(
    (_type) => {
      return Coffee;
    },
    (coffee) => {
      return coffee.flavors;
    },
  )
  coffees: Coffee[];
}
