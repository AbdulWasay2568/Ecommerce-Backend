import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AddonOptionsService } from './addon-options.service';
import { CreateAddonOptionDto } from './dto/create-addon-option.dto';
import { UpdateAddonOptionDto } from './dto/update-addon-option.dto';

@Controller('addon-options')
export class AddonOptionsController {
  constructor(private readonly addonOptionsService: AddonOptionsService) {}

  @Post()
  create(@Body() createAddonOptionDto: CreateAddonOptionDto) {
    return this.addonOptionsService.create(createAddonOptionDto);
  }

  @Get()
  findAll() {
    return this.addonOptionsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.addonOptionsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAddonOptionDto: UpdateAddonOptionDto) {
    return this.addonOptionsService.update(+id, updateAddonOptionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.addonOptionsService.remove(+id);
  }
}
