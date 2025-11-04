import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateClassTypeDto } from './dto/create-class-type.dto';

@Injectable()
export class ClassTypesService {
  constructor(private prisma: PrismaService) {}

  async create(createClassTypeDto: CreateClassTypeDto, orgId: string) {
    return this.prisma.classType.create({
      data: {
        orgId,
        name: createClassTypeDto.name,
        konsumTyp: createClassTypeDto.konsumTyp,
      },
    });
  }

  async findAll(orgId: string) {
    return this.prisma.classType.findMany({
      where: { orgId },
      orderBy: { name: 'asc' },
    });
  }
}

