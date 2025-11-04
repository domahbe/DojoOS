import { Module } from '@nestjs/common';
import { DisciplinesController } from './disciplines/disciplines.controller';
import { DisciplinesService } from './disciplines/disciplines.service';
import { LevelsController } from './levels/levels.controller';
import { LevelsService } from './levels/levels.service';
import { ClassTypesController } from './class-types/class-types.controller';
import { ClassTypesService } from './class-types/class-types.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [DisciplinesController, LevelsController, ClassTypesController],
  providers: [DisciplinesService, LevelsService, ClassTypesService],
})
export class CatalogModule {}

