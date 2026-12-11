import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { In } from 'typeorm';
import { CoffeesService } from './coffees.service';
import { Coffee } from './entities/coffee.entity';
import { Flavor } from './entities/flavor.entity';

describe('CoffeesService', () => {
  let service: CoffeesService;

  const coffeeRepository = {
    create: vi.fn((coffee) => coffee),
    preload: vi.fn(),
    save: vi.fn((coffee) => Promise.resolve(coffee)),
  };
  const flavorRepository = {
    upsert: vi.fn(() => Promise.resolve({})),
    find: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CoffeesService,
        { provide: getRepositoryToken(Coffee), useValue: coffeeRepository },
        { provide: getRepositoryToken(Flavor), useValue: flavorRepository },
      ],
    }).compile();

    service = module.get<CoffeesService>(CoffeesService);
  });

  describe('update', () => {
    it('leaves flavors untouched when the dto omits them', async () => {
      coffeeRepository.preload.mockResolvedValue({ id: 1, name: 'New' });

      await service.update(1, { name: 'New' });

      expect(flavorRepository.upsert).not.toHaveBeenCalled();
      expect(coffeeRepository.preload).toHaveBeenCalledWith({
        id: 1,
        name: 'New',
        flavors: undefined,
      });
    });

    it('replaces flavors when the dto provides them', async () => {
      const vanilla = { id: 7, name: 'vanilla' };
      flavorRepository.find.mockResolvedValue([vanilla]);
      coffeeRepository.preload.mockResolvedValue({ id: 1 });

      await service.update(1, { flavors: ['vanilla'] });

      expect(coffeeRepository.preload).toHaveBeenCalledWith({
        id: 1,
        flavors: [vanilla],
      });
    });
  });

  describe('create', () => {
    it('upserts each flavor name once, keyed on the unique name', async () => {
      flavorRepository.find.mockResolvedValue([]);

      await service.create({
        name: 'Latte',
        brand: 'Acme',
        flavors: ['vanilla', 'caramel', 'vanilla'],
      });

      expect(flavorRepository.upsert).toHaveBeenCalledWith(
        [{ name: 'vanilla' }, { name: 'caramel' }],
        { conflictPaths: ['name'], skipUpdateIfNoValuesChanged: true },
      );
      expect(flavorRepository.find).toHaveBeenCalledWith({
        where: { name: In(['vanilla', 'caramel']) },
      });
    });
  });
});
