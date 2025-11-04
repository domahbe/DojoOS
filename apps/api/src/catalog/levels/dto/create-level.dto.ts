import { IsString, IsOptional, IsInt } from 'class-validator';

export class CreateLevelDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsInt()
  minAge?: number;

  @IsOptional()
  @IsInt()
  maxAge?: number;

  @IsOptional()
  @IsInt()
  order?: number;
}

