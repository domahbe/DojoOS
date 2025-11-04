import { IsString, IsOptional, IsInt, IsObject, IsIn } from 'class-validator';

export class CreateClassDto {
  @IsString()
  standortId: string;

  @IsString()
  disziplinId: string;

  @IsOptional()
  @IsString()
  levelId?: string;

  @IsString()
  kursartId: string;

  @IsOptional()
  @IsString()
  trainerId?: string;

  @IsOptional()
  @IsString()
  rrule?: string;

  @IsInt()
  kapazitaet: number;

  @IsOptional()
  @IsInt()
  creditKosten?: number;

  @IsOptional()
  @IsObject()
  altersrange?: Record<string, unknown>;

  @IsOptional()
  @IsString()
  @IsIn(['public', 'private', 'hidden'])
  sichtbarkeit?: string;
}

