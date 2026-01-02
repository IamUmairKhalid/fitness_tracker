import { IsOptional, IsNumber, IsString, Min } from 'class-validator';

export class UpdateWorkoutDto {
  @IsOptional()
  @IsString()
  exerciseName?: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  duration?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  calories?: number;
}


