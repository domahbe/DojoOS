import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ClassTypesService } from './class-types.service';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Tenant } from '../../common/decorators/tenant.decorator';
import { CreateClassTypeDto } from './dto/create-class-type.dto';

@Controller('catalog/class-types')
@UseGuards(RolesGuard)
export class ClassTypesController {
  constructor(private readonly classTypesService: ClassTypesService) {}

  @Post()
  @Roles('admin', 'manager')
  create(@Body() createClassTypeDto: CreateClassTypeDto, @Tenant() orgId?: string) {
    if (!orgId) throw new Error('Organisation-ID fehlt');
    return this.classTypesService.create(createClassTypeDto, orgId);
  }

  @Get()
  @Roles('admin', 'manager', 'trainer', 'frontdesk')
  findAll(@Tenant() orgId?: string) {
    if (!orgId) throw new Error('Organisation-ID fehlt');
    return this.classTypesService.findAll(orgId);
  }
}

