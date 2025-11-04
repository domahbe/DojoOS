import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrgDto } from './dto/create-org.dto';

@Injectable()
export class OrgsService {
  constructor(private prisma: PrismaService) {}

  async create(createOrgDto: CreateOrgDto) {
    return this.prisma.organisation.create({
      data: {
        name: createOrgDto.name,
        settingsJson: (createOrgDto.settingsJson || {}) as Prisma.InputJsonValue,
      },
    });
  }

  async findOne(id: string, tenantOrgId?: string) {
    const org = await this.prisma.organisation.findUnique({
      where: { id },
    });

    if (!org) {
      throw new NotFoundException('Organisation nicht gefunden');
    }

    // Multi-Tenant Check: Nur eigene Organisation abrufbar
    if (tenantOrgId && org.id !== tenantOrgId) {
      throw new ForbiddenException('Zugriff verweigert');
    }

    return org;
  }
}

