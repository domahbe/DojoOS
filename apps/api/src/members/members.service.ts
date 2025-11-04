import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMemberDto } from './dto/create-member.dto';

@Injectable()
export class MembersService {
  constructor(private prisma: PrismaService) {}

  async create(createMemberDto: CreateMemberDto, orgId: string) {
    return this.prisma.member.create({
      data: {
        orgId,
        email: createMemberDto.email,
        firstName: createMemberDto.firstName,
        lastName: createMemberDto.lastName,
        dateOfBirth: createMemberDto.dateOfBirth,
        householdId: createMemberDto.householdId,
        customJson: (createMemberDto.customJson || {}) as Prisma.InputJsonValue,
        status: createMemberDto.status || 'active',
      },
    });
  }

  async findOne(id: string, orgId: string) {
    const member = await this.prisma.member.findFirst({
      where: { id, orgId },
      include: {
        household: true,
      },
    });

    if (!member) {
      throw new NotFoundException('Mitglied nicht gefunden');
    }

    return member;
  }

  async findAll(orgId: string) {
    return this.prisma.member.findMany({
      where: { orgId },
      orderBy: { lastName: 'asc' },
      include: {
        household: true,
      },
    });
  }
}

