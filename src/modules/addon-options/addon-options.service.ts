import { Injectable } from '@nestjs/common';
import { CreateAddonOptionDto } from './dto/create-addon-option.dto';
import { UpdateAddonOptionDto } from './dto/update-addon-option.dto';

@Injectable()
export class AddonOptionsService {
  create(createAddonOptionDto: CreateAddonOptionDto) {
    return 'This action adds a new addonOption';
  }

  findAll() {
    return `This action returns all addonOptions`;
  }

  findOne(id: number) {
    return `This action returns a #${id} addonOption`;
  }

  update(id: number, updateAddonOptionDto: UpdateAddonOptionDto) {
    return `This action updates a #${id} addonOption`;
  }

  remove(id: number) {
    return `This action removes a #${id} addonOption`;
  }
}
