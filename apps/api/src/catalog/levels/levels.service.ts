import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateLevelDto } from './dto/create-level.dto';

@Injectable()
export class LevelsService {
  constructor(private prisma: PrismaService) {}

  async create(createLevelDto: CreateLevelDto, orgId: string) {
    return this.prisma.level.create({
      data: {
        orgId,
        name: createLevelDto.name,
        minAge: createLevelDto.minAge,
        maxAge: createLevelDto.maxAge,
        order: createLevelDto.order || 0,
      },
    });
  }

  async findAll(orgId: string) {
    return this.prisma.level.findMany({
      where: { orgId },
      orderBy: { order: 'asc' },
    });
  }
}

