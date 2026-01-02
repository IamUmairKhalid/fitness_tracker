'use client';

import { Workout } from '@/lib/api';

interface WorkoutListProps {
  workouts: Workout[];
  onDelete: (id: number) => void;
}

export default function WorkoutList({ workouts, onDelete }: WorkoutListProps) {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (workouts.length === 0) {
    return (
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-md text-center">
        <p className="text-zinc-600 dark:text-zinc-400">No workouts yet. Start adding some!</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-zinc-50">
        Workout History
      </h2>
      <div className="space-y-3">
        {workouts.map((workout) => (
          <div
            key={workout.id}
            className="flex justify-between items-center p-4 bg-zinc-50 dark:bg-zinc-800 rounded-md border border-zinc-200 dark:border-zinc-700"
          >
            <div className="flex-1">
              <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-50">
                {workout.exerciseName}
              </h3>
              <div className="flex gap-4 mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                <span>⏱️ {workout.duration} min</span>
                <span>🔥 {workout.calories} cal</span>
                <span>📅 {formatDate(workout.date)}</span>
              </div>
            </div>
            <button
              onClick={() => onDelete(workout.id)}
              className="ml-4 px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors text-sm"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}


