import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLocationDto } from './dto/create-location.dto';

@Injectable()
export class LocationsService {
  constructor(private prisma: PrismaService) {}

  async create(createLocationDto: CreateLocationDto, orgId: string) {
    return this.prisma.location.create({
      data: {
        orgId,
        name: createLocationDto.name,
        address: createLocationDto.address,
        timezone: createLocationDto.timezone || 'Europe/Berlin',
        steuerprofilJson: (createLocationDto.steuerprofilJson || {}) as Prisma.InputJsonValue,
      },
    });
  }

  async findAll(orgId: string) {
    return this.prisma.location.findMany({
      where: { orgId },
      orderBy: { createdAt: 'desc' },
    });
  }
}

