import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateClassDto } from './dto/create-class.dto';

@Injectable()
export class ClassesService {
  constructor(private prisma: PrismaService) {}

  async create(createClassDto: CreateClassDto, orgId: string) {
    return this.prisma.class.create({
      data: {
        orgId,
        standortId: createClassDto.standortId,
        disziplinId: createClassDto.disziplinId,
        levelId: createClassDto.levelId,
        kursartId: createClassDto.kursartId,
        trainerId: createClassDto.trainerId,
        rrule: createClassDto.rrule,
        kapazitaet: createClassDto.kapazitaet,
        creditKosten: createClassDto.creditKosten,
        altersrange: (createClassDto.altersrange || {}) as Prisma.InputJsonValue,
        sichtbarkeit: createClassDto.sichtbarkeit || 'public',
      },
      include: {
        location: true,
        discipline: true,
        level: true,
        classType: true,
      },
    });
  }

  async findAll(
    orgId: string,
    filters?: { from?: string; to?: string; locationId?: string }
  ) {
    const where: any = { orgId };

    if (filters?.locationId) {
      where.standortId = filters.locationId;
    }

    return this.prisma.class.findMany({
      where,
      include: {
        location: true,
        discipline: true,
        level: true,
        classType: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}

