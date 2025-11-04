import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { LevelsService } from './levels.service';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Tenant } from '../../common/decorators/tenant.decorator';
import { CreateLevelDto } from './dto/create-level.dto';

@Controller('catalog/levels')
@UseGuards(RolesGuard)
export class LevelsController {
  constructor(private readonly levelsService: LevelsService) {}

  @Post()
  @Roles('admin', 'manager')
  create(@Body() createLevelDto: CreateLevelDto, @Tenant() orgId?: string) {
    if (!orgId) throw new Error('Organisation-ID fehlt');
    return this.levelsService.create(createLevelDto, orgId);
  }

  @Get()
  @Roles('admin', 'manager', 'trainer', 'frontdesk')
  findAll(@Tenant() orgId?: string) {
    if (!orgId) throw new Error('Organisation-ID fehlt');
    return this.levelsService.findAll(orgId);
  }
}

