import { Controller, Get, Post, Body, Query, UseGuards } from '@nestjs/common';
import { ClassesService } from './classes.service';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Tenant } from '../common/decorators/tenant.decorator';
import { CreateClassDto } from './dto/create-class.dto';

@Controller('classes')
@UseGuards(RolesGuard)
export class ClassesController {
  constructor(private readonly classesService: ClassesService) {}

  @Post()
  @Roles('admin', 'manager')
  create(@Body() createClassDto: CreateClassDto, @Tenant() orgId?: string) {
    if (!orgId) throw new Error('Organisation-ID fehlt');
    return this.classesService.create(createClassDto, orgId);
  }

  @Get()
  @Roles('admin', 'manager', 'trainer', 'frontdesk', 'member')
  findAll(
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('location') locationId?: string,
    @Tenant() orgId?: string
  ) {
    if (!orgId) throw new Error('Organisation-ID fehlt');
    return this.classesService.findAll(orgId, { from, to, locationId });
  }
}

