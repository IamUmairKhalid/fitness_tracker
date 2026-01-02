'use client';

import { WorkoutStats } from '@/lib/api';

interface StatsCardProps {
  stats: WorkoutStats | null;
}

export default function StatsCard({ stats }: StatsCardProps) {
  if (!stats) {
    return null;
  }

  const statItems = [
    {
      label: 'Total Workouts',
      value: stats.totalWorkouts,
      icon: '💪',
      color: 'bg-blue-100 dark:bg-blue-900',
    },
    {
      label: 'Total Minutes',
      value: stats.totalDuration,
      icon: '⏱️',
      color: 'bg-green-100 dark:bg-green-900',
    },
    {
      label: 'Total Calories',
      value: stats.totalCalories,
      icon: '🔥',
      color: 'bg-orange-100 dark:bg-orange-900',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {statItems.map((item) => (
        <div
          key={item.label}
          className={`${item.color} p-6 rounded-lg shadow-md`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 font-medium">
                {item.label}
              </p>
              <p className="text-3xl font-bold mt-1 text-zinc-900 dark:text-zinc-50">
                {item.value}
              </p>
            </div>
            <div className="text-4xl">{item.icon}</div>
          </div>
        </div>
      ))}
    </div>
  );
}


