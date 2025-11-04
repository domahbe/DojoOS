import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { OrgsService } from './orgs.service';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Tenant } from '../common/decorators/tenant.decorator';
import { CreateOrgDto } from './dto/create-org.dto';

@Controller('orgs')
@UseGuards(RolesGuard)
export class OrgsController {
  constructor(private readonly orgsService: OrgsService) {}

  @Post()
  @Roles('admin')
  create(@Body() createOrgDto: CreateOrgDto) {
    return this.orgsService.create(createOrgDto);
  }

  @Get(':id')
  @Roles('admin', 'manager')
  findOne(@Param('id') id: string, @Tenant() orgId?: string) {
    return this.orgsService.findOne(id, orgId);
  }
}

