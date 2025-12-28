import { Test, TestingModule } from '@nestjs/testing';
import { AddonOptionsController } from './addon-options.controller';
import { AddonOptionsService } from './addon-options.service';

describe('AddonOptionsController', () => {
  let controller: AddonOptionsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AddonOptionsController],
      providers: [AddonOptionsService],
    }).compile();

    controller = module.get<AddonOptionsController>(AddonOptionsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
