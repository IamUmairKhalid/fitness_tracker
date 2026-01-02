'use client';

import { useState } from 'react';
import { createWorkout, CreateWorkoutDto } from '@/lib/api';

interface WorkoutFormProps {
  onWorkoutAdded: () => void;
}

export default function WorkoutForm({ onWorkoutAdded }: WorkoutFormProps) {
  const [formData, setFormData] = useState<CreateWorkoutDto>({
    exerciseName: '',
    duration: 0,
    calories: 0,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      await createWorkout(formData);
      setFormData({ exerciseName: '', duration: 0, calories: 0 });
      onWorkoutAdded();
    } catch (err) {
      setError('Failed to add workout. Please try again.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-zinc-50">
        Add New Workout
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="exerciseName" className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">
            Exercise Name
          </label>
          <input
            type="text"
            id="exerciseName"
            value={formData.exerciseName}
            onChange={(e) => setFormData({ ...formData, exerciseName: e.target.value })}
            required
            className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:text-zinc-50"
            placeholder="e.g., Running, Push-ups"
          />
        </div>

        <div>
          <label htmlFor="duration" className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">
            Duration (minutes)
          </label>
          <input
            type="number"
            id="duration"
            value={formData.duration || ''}
            onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) || 0 })}
            required
            min="1"
            className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:text-zinc-50"
          />
        </div>

        <div>
          <label htmlFor="calories" className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">
            Calories Burned
          </label>
          <input
            type="number"
            id="calories"
            value={formData.calories || ''}
            onChange={(e) => setFormData({ ...formData, calories: parseInt(e.target.value) || 0 })}
            required
            min="0"
            className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:text-zinc-50"
          />
        </div>

        {error && (
          <div className="text-red-500 text-sm">{error}</div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-zinc-400 transition-colors"
        >
          {isSubmitting ? 'Adding...' : 'Add Workout'}
        </button>
      </form>
    </div>
  );
}


