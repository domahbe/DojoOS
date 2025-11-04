import { IsString, IsOptional, IsArray } from 'class-validator';

export class CreateDisciplineDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];
}

