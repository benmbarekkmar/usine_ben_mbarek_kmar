import {IsBoolean,IsDateString,IsInt,IsString,Max,Min, } from 'class-validator';

export class UpdateUsineBenMbarekKmar {

  @IsString()
  nom?: string;

  @IsDateString()
  dateConstruction?: Date;

  @IsBoolean()
  status?: boolean;

  @IsInt()
  @Min(1)
  @Max(100)
  nbreEmployee?: number;
}
