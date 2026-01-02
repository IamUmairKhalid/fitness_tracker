import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('workouts')
export class Workout {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  exerciseName: string;

  @Column()
  duration: number; // in minutes

  @Column()
  calories: number;

  @CreateDateColumn()
  date: Date;
}


