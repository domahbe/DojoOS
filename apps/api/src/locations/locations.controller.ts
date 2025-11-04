import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { LocationsService } from './locations.service';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Tenant } from '../common/decorators/tenant.decorator';
import { CreateLocationDto } from './dto/create-location.dto';

@Controller('locations')
@UseGuards(RolesGuard)
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  @Post()
  @Roles('admin', 'manager')
  create(@Body() createLocationDto: CreateLocationDto, @Tenant() orgId?: string) {
    if (!orgId) {
      throw new Error('Organisation-ID fehlt');
    }
    return this.locationsService.create(createLocationDto, orgId);
  }

  @Get()
  @Roles('admin', 'manager', 'trainer', 'frontdesk')
  findAll(@Tenant() orgId?: string) {
    if (!orgId) {
      throw new Error('Organisation-ID fehlt');
    }
    return this.locationsService.findAll(orgId);
  }
}

