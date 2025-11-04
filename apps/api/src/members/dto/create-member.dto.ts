import { IsString, IsEmail, IsOptional, IsObject, IsDateString } from 'class-validator';

export class CreateMemberDto {
  @IsEmail()
  email: string;

  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsOptional()
  @IsDateString()
  dateOfBirth?: string;

  @IsOptional()
  @IsString()
  householdId?: string;

  @IsOptional()
  @IsObject()
  customJson?: Record<string, unknown>;

  @IsOptional()
  @IsString()
  status?: string;
}

