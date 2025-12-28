import { Module } from '@nestjs/common';
import { AddonOptionsService } from './addon-options.service';
import { AddonOptionsController } from './addon-options.controller';

@Module({
  controllers: [AddonOptionsController],
  providers: [AddonOptionsService],
})
export class AddonOptionsModule {}
