import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateDisciplineDto } from './dto/create-discipline.dto';

@Injectable()
export class DisciplinesService {
  constructor(private prisma: PrismaService) {}

  async create(createDisciplineDto: CreateDisciplineDto, orgId: string) {
    return this.prisma.discipline.create({
      data: {
        orgId,
        name: createDisciplineDto.name,
        tags: createDisciplineDto.tags || [],
      },
    });
  }

  async findAll(orgId: string) {
    return this.prisma.discipline.findMany({
      where: { orgId },
      orderBy: { name: 'asc' },
    });
  }
}

