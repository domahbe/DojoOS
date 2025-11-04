import { IsString, IsOptional, IsObject } from 'class-validator';

export class CreateOrgDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsObject()
  settingsJson?: Record<string, unknown>;
}

