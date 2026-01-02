import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Workout } from './entities/workout.entity';
import { CreateWorkoutDto } from './dto/create-workout.dto';
import { UpdateWorkoutDto } from './dto/update-workout.dto';

@Injectable()
export class WorkoutsService {
  constructor(
    @InjectRepository(Workout)
    private workoutsRepository: Repository<Workout>,
  ) {}

  // Create a new workout
  async create(createWorkoutDto: CreateWorkoutDto): Promise<Workout> {
    const workout = this.workoutsRepository.create(createWorkoutDto);
    return await this.workoutsRepository.save(workout);
  }

  // Get all workouts
  async findAll(): Promise<Workout[]> {
    return await this.workoutsRepository.find({
      order: { date: 'DESC' },
    });
  }

  // Get one workout by ID
  async findOne(id: number): Promise<Workout> {
    const workout = await this.workoutsRepository.findOne({ where: { id } });
    if (!workout) {
      throw new NotFoundException(`Workout with ID ${id} not found`);
    }
    return workout;
  }

  // Update a workout
  async update(id: number, updateWorkoutDto: UpdateWorkoutDto): Promise<Workout> {
    const workout = await this.findOne(id);
    Object.assign(workout, updateWorkoutDto);
    return await this.workoutsRepository.save(workout);
  }

  // Delete a workout
  async remove(id: number): Promise<void> {
    const workout = await this.findOne(id);
    await this.workoutsRepository.remove(workout);
  }

  // Get total statistics
  async getStats(): Promise<any> {
    const workouts = await this.workoutsRepository.find();
    const totalWorkouts = workouts.length;
    const totalCalories = workouts.reduce((sum, w) => sum + w.calories, 0);
    const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);

    return {
      totalWorkouts,
      totalCalories,
      totalDuration,
    };
  }
}


