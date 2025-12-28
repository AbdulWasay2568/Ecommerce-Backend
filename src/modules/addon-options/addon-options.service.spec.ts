import { Test, TestingModule } from '@nestjs/testing';
import { AddonOptionsService } from './addon-options.service';

describe('AddonOptionsService', () => {
  let service: AddonOptionsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AddonOptionsService],
    }).compile();

    service = module.get<AddonOptionsService>(AddonOptionsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
