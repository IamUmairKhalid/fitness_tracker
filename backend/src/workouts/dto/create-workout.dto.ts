import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateWorkoutDto {
  @IsNotEmpty()
  @IsString()
  exerciseName: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  duration: number;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  calories: number;
}


