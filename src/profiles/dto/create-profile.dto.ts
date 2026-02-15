import { IsString, Length } from 'class-validator';

export class CreateProfileDto {
  @IsString()
  @Length(3, 100)
  name: string;

  @IsString()
  description: string;
}

export class updateProfileDto {
  @IsString()
  @Length(3)
  name: string;

  @IsString()
  description: string;
}
