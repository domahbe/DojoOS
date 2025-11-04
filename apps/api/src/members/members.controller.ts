import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { MembersService } from './members.service';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Tenant } from '../common/decorators/tenant.decorator';
import { CreateMemberDto } from './dto/create-member.dto';

@Controller('members')
@UseGuards(RolesGuard)
export class MembersController {
  constructor(private readonly membersService: MembersService) {}

  @Post()
  @Roles('admin', 'manager', 'frontdesk')
  create(@Body() createMemberDto: CreateMemberDto, @Tenant() orgId?: string) {
    if (!orgId) throw new Error('Organisation-ID fehlt');
    return this.membersService.create(createMemberDto, orgId);
  }

  @Get(':id')
  @Roles('admin', 'manager', 'trainer', 'frontdesk')
  findOne(@Param('id') id: string, @Tenant() orgId?: string) {
    if (!orgId) throw new Error('Organisation-ID fehlt');
    return this.membersService.findOne(id, orgId);
  }

  @Get()
  @Roles('admin', 'manager', 'trainer', 'frontdesk')
  findAll(@Tenant() orgId?: string) {
    if (!orgId) throw new Error('Organisation-ID fehlt');
    return this.membersService.findAll(orgId);
  }
}

