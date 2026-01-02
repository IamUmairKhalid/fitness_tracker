'use client';

import { useState, useEffect } from 'react';
import WorkoutForm from '@/components/WorkoutForm';
import WorkoutList from '@/components/WorkoutList';
import StatsCard from '@/components/StatsCard';
import { getAllWorkouts, getWorkoutStats, deleteWorkout, Workout, WorkoutStats } from '@/lib/api';

export default function Home() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [stats, setStats] = useState<WorkoutStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      setError('');
      const [workoutsData, statsData] = await Promise.all([
        getAllWorkouts(),
        getWorkoutStats(),
      ]);
      setWorkouts(workoutsData);
      setStats(statsData);
    } catch (err) {
      setError('Failed to fetch data. Make sure the backend is running on port 3001.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleWorkoutAdded = () => {
    fetchData();
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteWorkout(id);
      fetchData();
    } catch (err) {
      console.error('Failed to delete workout:', err);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Header */}
      <header className="bg-white dark:bg-zinc-900 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50">
            💪 Fitness Tracker
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 mt-1">
            Track your workouts and monitor your progress
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {error && (
          <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <div className="text-xl text-zinc-600 dark:text-zinc-400">Loading...</div>
          </div>
        ) : (
          <>
            {/* Statistics Cards */}
            <StatsCard stats={stats} />

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Workout Form */}
              <div>
                <WorkoutForm onWorkoutAdded={handleWorkoutAdded} />
              </div>

              {/* Workout List */}
              <div>
                <WorkoutList workouts={workouts} onDelete={handleDelete} />
              </div>
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-zinc-900 mt-12 py-6 text-center text-zinc-600 dark:text-zinc-400">
        <p>Built with Next.js & NestJS</p>
      </footer>
    </div>
  );
}
