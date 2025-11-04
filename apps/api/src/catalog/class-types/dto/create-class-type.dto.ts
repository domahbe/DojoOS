import { IsString, IsIn } from 'class-validator';

export class CreateClassTypeDto {
  @IsString()
  name: string;

  @IsString()
  @IsIn(['abo_only', 'credit', 'dropin'])
  konsumTyp: string;
}

