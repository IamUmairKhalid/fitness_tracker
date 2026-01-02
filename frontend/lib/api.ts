// API Service Layer - handles all backend communication

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export interface Workout {
  id: number;
  exerciseName: string;
  duration: number;
  calories: number;
  date: string;
}

export interface CreateWorkoutDto {
  exerciseName: string;
  duration: number;
  calories: number;
}

export interface WorkoutStats {
  totalWorkouts: number;
  totalCalories: number;
  totalDuration: number;
}

// Get all workouts
export async function getAllWorkouts(): Promise<Workout[]> {
  const response = await fetch(`${API_BASE_URL}/workouts`);
  if (!response.ok) {
    throw new Error('Failed to fetch workouts');
  }
  return response.json();
}

// Get workout statistics
export async function getWorkoutStats(): Promise<WorkoutStats> {
  const response = await fetch(`${API_BASE_URL}/workouts/stats`);
  if (!response.ok) {
    throw new Error('Failed to fetch stats');
  }
  return response.json();
}

// Create a new workout
export async function createWorkout(workout: CreateWorkoutDto): Promise<Workout> {
  const response = await fetch(`${API_BASE_URL}/workouts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(workout),
  });
  if (!response.ok) {
    throw new Error('Failed to create workout');
  }
  return response.json();
}

// Delete a workout
export async function deleteWorkout(id: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/workouts/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete workout');
  }
}


