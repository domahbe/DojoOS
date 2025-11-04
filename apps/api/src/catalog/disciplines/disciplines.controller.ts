import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { DisciplinesService } from './disciplines.service';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Tenant } from '../../common/decorators/tenant.decorator';
import { CreateDisciplineDto } from './dto/create-discipline.dto';

@Controller('catalog/disciplines')
@UseGuards(RolesGuard)
export class DisciplinesController {
  constructor(private readonly disciplinesService: DisciplinesService) {}

  @Post()
  @Roles('admin', 'manager')
  create(@Body() createDisciplineDto: CreateDisciplineDto, @Tenant() orgId?: string) {
    if (!orgId) throw new Error('Organisation-ID fehlt');
    return this.disciplinesService.create(createDisciplineDto, orgId);
  }

  @Get()
  @Roles('admin', 'manager', 'trainer', 'frontdesk')
  findAll(@Tenant() orgId?: string) {
    if (!orgId) throw new Error('Organisation-ID fehlt');
    return this.disciplinesService.findAll(orgId);
  }
}

