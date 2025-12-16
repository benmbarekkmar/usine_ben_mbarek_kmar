import {IsBoolean,IsDate,IsInt,IsString,Max,Min,} from 'class-validator';

export class CreateUsineBenMbarekKmar {

  @IsString()
  nom: string;

  @IsDate()
  dateConstruction: Date;

  @IsBoolean()
  status: boolean;

  @IsInt()
  @Min(1)
  @Max(100)
  nbreEmployee: number;
}
